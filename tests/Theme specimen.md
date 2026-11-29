# Henry 主题 · 阅读与编辑

这是一份不含私人数据的验收样例。正文以 Live Preview 的字号和行距为基准，保留足够的呼吸空间。English text, numbers 12345, and 中文标点 should share the same rhythm.

第二段检查段落间距。**粗体仍使用正文颜色**，*斜体依靠字形区分*，~~删除线~~，以及 `inlineCode(value)`。访问 [Obsidian 文档](https://help.obsidian.md) 或 [[Henry theme missing target|未解析链接]]，用下划线区分链接。

## 二级标题：安静的层级

### 三级标题与中文加粗

- 第一项：**重点内容**与正文使用同一色系。
- 第二项包含 `const value = 42`，检查行内代码的高度。
  - 嵌套项目，不应突然增加多余的空白。
- [ ] 尚未完成的任务
- [x] 已完成的任务

#### 四级标题包含 `a.very.long.functionName(argument)` 与换行后仍然可读的中文标题，用来检查窄窗口内是否发生重叠

> 引用内容用细边框区分，正文保持柔和。引用是少量允许出现语义颜色的区域。

> [!cite] 引文 / Citation
> 保留引文的语义色，避免整篇笔记出现彩色标题。

> [!warning] 注意
> 警告仍保留必要的语义提示，不影响正文排版。

## 代码与表格

```typescript
type Note = { title: string; completed: boolean };
const note: Note = { title: "Henry", completed: true };
console.log(note.title); // fenced code keeps syntax highlighting
```

| 内容 | 行内代码 | 说明 |
| --- | --- | --- |
| 中文单元格 | `value.withSomeLongName()` | 不应与下一行重叠，允许合理换行 |
| English | `42` | 统一边框、留白、背景 |

##### 五级标题

###### 六级标题

---

## 图示

```mermaid
flowchart LR
  A[Live Preview] --> B[共同样式]
  C[Reading] --> B
  B --> D[Henry]
```

![Alignment specimen](henry-theme-specimen.svg#center)
