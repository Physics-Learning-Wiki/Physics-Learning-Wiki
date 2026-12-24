import EasyMDE from "easymde";
import { loadPreviewMathJax } from "./math-preview.js";
import { sanitizePreviewHtml } from "./sanitizer.js";

export { sanitizePreviewHtml };

export interface EditorHandle {
  instance: EasyMDE;
  dispose(): void;
}

interface MarkdownPreviewContext {
  parent: { markdown(markdown: string): string };
}

export function createEditor(
  textarea: HTMLTextAreaElement,
  options: Omit<EasyMDE.Options, "element" | "previewRender">,
  signal: AbortSignal
): EditorHandle | undefined {
  if (signal.aborted) return undefined;

  let generation = 0;
  let previewTimer: ReturnType<typeof setTimeout> | undefined;
  const previewRender: NonNullable<EasyMDE.Options["previewRender"]> = function (
    this: MarkdownPreviewContext,
    markdown,
    previewElement
  ) {
    const html = sanitizePreviewHtml(this.parent.markdown(markdown));
    previewElement.innerHTML = html;
    if (previewTimer) clearTimeout(previewTimer);
    const current = ++generation;
    const active = () => current === generation && !signal.aborted && previewElement.isConnected;
    const renderMath = async () => {
      try {
        const mathJax = await loadPreviewMathJax(signal);
        if (!active()) return;
        mathJax.typesetClear?.([previewElement]);
        await mathJax.typesetPromise?.([previewElement]);
      } catch {
        if (!active()) return;
        const message = document.createElement("div");
        message.setAttribute("role", "status");
        message.className = "submit-preview-error";
        message.textContent = "公式预览暂不可用，原文已保留。";
        const retry = document.createElement("button");
        retry.type = "button";
        retry.className = "submit-button";
        retry.textContent = "重试公式预览";
        retry.onclick = () => {
          if (!active()) return;
          previewElement.innerHTML = html;
          void renderMath();
        };
        message.append(retry);
        previewElement.prepend(message);
      }
    };
    previewTimer = setTimeout(() => void renderMath(), 250);
    return previewElement.innerHTML;
  };

  const instance = new EasyMDE({
    ...options,
    element: textarea,
    previewRender,
    autoDownloadFontAwesome: false
  });
  const input = instance.codemirror.getInputField();
  const labels = Array.from(textarea.labels ?? []);
  input.id = `${textarea.id}-editor`;
  if (labels.length) {
    for (const [index, label] of labels.entries()) {
      if (!label.id) label.id = `${textarea.id}-label-${index}`;
      label.htmlFor = input.id;
    }
    input.setAttribute("aria-labelledby", labels.map(label => label.id).join(" "));
    input.setAttribute(
      "aria-required",
      String(textarea.required || labels.some(label => label.textContent?.includes("*")))
    );
  } else input.setAttribute("aria-label", textarea.getAttribute("aria-label") || textarea.name || "Markdown 正文");
  const description = textarea.getAttribute("aria-describedby");
  if (description) input.setAttribute("aria-describedby", description);
  let disposed = false;
  const dispose = () => {
    if (disposed) return;
    disposed = true;
    generation++;
    signal.removeEventListener("abort", dispose);
    if (previewTimer) clearTimeout(previewTimer);
    for (const label of labels) label.htmlFor = textarea.id;
    try {
      instance.toTextArea();
    } catch {
      // Ignore teardown errors if instant navigation detached the editor first.
    }
  };
  signal.addEventListener("abort", dispose, { once: true });
  return { instance, dispose };
}

function toolbarButton(
  name: string,
  title: string,
  icon: string,
  action: (editor: EasyMDE) => void,
  noDisable?: boolean
): EasyMDE.ToolbarIcon {
  const item: EasyMDE.ToolbarIcon = { name, title, icon, action, className: "plw-editor-toolbar__icon" };
  if (noDisable) item.noDisable = true;
  return item;
}

function insertMath(editor: EasyMDE, block: boolean): void {
  const codeMirror = editor.codemirror;
  const selection = codeMirror.getSelection();
  if (block) {
    const start = codeMirror.indexFromPos(codeMirror.getCursor("from"));
    const end = codeMirror.indexFromPos(codeMirror.getCursor("to"));
    const markdown = codeMirror.getValue();
    const before = markdown.slice(0, start);
    const after = markdown.slice(end);
    const prefix = before.endsWith("\n\n") || !before ? "" : before.endsWith("\n") ? "\n" : "\n\n";
    const suffix = after.startsWith("\n\n") || !after ? "" : after.startsWith("\n") ? "\n" : "\n\n";
    const body = selection.replace(/^\n+|\n+$/g, "");
    codeMirror.replaceSelection(`${prefix}$$\n${body}\n$$${suffix}`);
    if (!selection) codeMirror.setCursor(codeMirror.posFromIndex(start + prefix.length + 3));
    return;
  }

  codeMirror.replaceSelection(`$${selection}$`);
  if (!selection) {
    const position = codeMirror.getCursor();
    codeMirror.setCursor({ line: position.line, ch: position.ch - 1 });
  }
}

export function createEditorToolbar(includeImages: boolean): NonNullable<EasyMDE.Options["toolbar"]> {
  const toolbar: Array<EasyMDE.ToolbarIcon | "|"> = [
    toolbarButton("bold", "加粗", "B", editor => EasyMDE.toggleBold(editor)),
    toolbarButton("italic", "斜体", "I", editor => EasyMDE.toggleItalic(editor)),
    toolbarButton("heading", "标题", "H", editor => EasyMDE.toggleHeadingSmaller(editor)),
    "|",
    toolbarButton("quote", "引用", "❝", editor => EasyMDE.toggleBlockquote(editor)),
    toolbarButton("unordered-list", "无序列表", "•", editor => EasyMDE.toggleUnorderedList(editor)),
    toolbarButton("ordered-list", "有序列表", "1.", editor => EasyMDE.toggleOrderedList(editor)),
    "|",
    toolbarButton("link", "链接", "↗", editor => EasyMDE.drawLink(editor))
  ];

  if (includeImages) toolbar.push(toolbarButton("image", "图片", "▧", editor => EasyMDE.drawImage(editor)));
  toolbar.push(
    "|",
    toolbarButton("inline-math", "插入行内公式", "𝑥", editor => insertMath(editor, false)),
    toolbarButton("block-math", "插入块级公式", "∑", editor => insertMath(editor, true)),
    "|",
    toolbarButton("preview", "预览", "◉", editor => EasyMDE.togglePreview(editor), true),
    toolbarButton("side-by-side", "并排预览", "◫", editor => EasyMDE.toggleSideBySide(editor), true),
    toolbarButton("fullscreen", "全屏", "⛶", editor => EasyMDE.toggleFullScreen(editor), true)
  );
  return toolbar;
}
