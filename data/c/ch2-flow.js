window.COURSE_DATA = window.COURSE_DATA || {};
window.COURSE_DATA.c = window.COURSE_DATA.c || {};

window.COURSE_DATA.c.ch2 = {
  id: 2,
  title: "Կառավարման հոսք",
  lessons: [
    {
      title: "if / else պայմաններ",
      type: "steps",
      steps: [
        {
          title: "Ճյուղավորում C-ում",
          html: `
            <p class="step-text"><code>if / else</code> կառուցվածքը թույլ է տալիս կատարել տարբեր գործողություններ՝ ըստ պայմանի։</p>
            <div class="code-box">int score = 86;
if (score >= 90) {
    printf("Grade: A\\n");
} else if (score >= 75) {
    printf("Grade: B\\n");
} else {
    printf("Grade: C\\n");
}</div>
          `
        }
      ]
    },
    {
      title: "for և while ցիկլեր",
      type: "lesson",
      body: "Ցիկլերը կրկնում են կոդի բլոկը, քանի դեռ պայմանը ճշմարիտ է։",
      code: '#include <stdio.h>\nint main() {\n    for (int i = 1; i <= 3; i++) {\n        printf("i = %d\\n", i);\n    }\n    return 0;\n}'
    }
  ]
};