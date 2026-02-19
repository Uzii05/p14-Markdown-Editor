const markdownInput = document.getElementById("markdownInput");
const preview = document.getElementById("preview");

// Default text
markdownInput.value = `# Welcome ✨

## This is a Markdown Editor

- Live Preview
- Bold Text: **Hello**
- Italic Text: *Hi*
- Code Block:

\`\`\`js
console.log("Hello Uzi!");
\`\`\`
`;

preview.innerHTML = marked.parse(markdownInput.value);

markdownInput.addEventListener("input", function () {
    const markdownText = markdownInput.value;
    preview.innerHTML = marked.parse(markdownText);
});
