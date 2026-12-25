window.COURSE_DATA = window.COURSE_DATA || {};
window.COURSE_DATA.c = window.COURSE_DATA.c || {};

window.COURSE_DATA.c.ch3 = {
  id: 3,
  title: "Ֆունկցիաներ",
  lessons: [
    {
      title: "Ֆունկցիայի հայտարարում և կանչ",
      type: "lesson",
      body: "Ֆունկցիաները բաժանում են ծրագիրը փոքր, վերօգտագործելի մասերի։",
      code: '#include <stdio.h>\n\nint add(int a, int b) {\n    return a + b;\n}\n\nint main() {\n    printf("Sum = %d\\n", add(4, 6));\n    return 0;\n}'
    }
  ]
};