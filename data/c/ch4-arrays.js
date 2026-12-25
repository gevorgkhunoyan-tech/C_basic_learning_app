window.COURSE_DATA = window.COURSE_DATA || {};
window.COURSE_DATA.c = window.COURSE_DATA.c || {};

window.COURSE_DATA.c.ch4 = {
  id: 4,
  title: "Զանգվածներ և ցուցիչներ",
  lessons: [
    {
      title: "Միաչափ զանգվածներ",
      type: "lesson",
      body: "Զանգվածի ինդեքսավորումը սկսվում է 0-ից։",
      code: '#include <stdio.h>\nint main() {\n    int arr[3] = {10, 20, 30};\n    printf("arr[1] = %d\\n", arr[1]);\n    return 0;\n}'
    },
    {
      title: "Ցուցիչների հիմունքներ",
      type: "lesson",
      body: "Ցուցիչը պահում է այլ փոփոխականի հասցեն հիշողության մեջ։",
      code: '#include <stdio.h>\nint main() {\n    int x = 42;\n    int *ptr = &x;\n    printf("*ptr = %d\\n", *ptr);\n    return 0;\n}'
    }
  ]
};