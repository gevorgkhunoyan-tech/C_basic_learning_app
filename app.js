const C_PRESETS = {
  basics: [
    "#include <stdio.h>",
    "",
    "int main() {",
    "    int a = 12, b = 5;",
    "    double ratio = (double)a / b;",
    '    printf("a + b = %d\\n", a + b);',
    '    printf("a %% b = %d\\n", a % b);',
    '    printf("ratio = %.2f\\n", ratio);',
    "    return 0;",
    "}"
  ].join("\n"),
  precisionIncDec: [
    "#include <stdio.h>",
    "",
    "int main() {",
    "    double number1 = 45.5385;",
    "    float number2 = 45.0;",
    '    printf("%.2lf\\n", number1);',
    '    printf("%.2f\\n", number2);',
    "    int n1 = 5, n2 = 4;",
    "    ++n1;",
    "    --n2;",
    '    printf("n1 = %d\\n", n1);',
    '    printf("n2 = %d\\n", n2);',
    "    return 0;",
    "}"
  ].join("\n"),
  sizeofSwap: [
    "#include <stdio.h>",
    "",
    "int main() {",
    "    int a = 5, b = 10, temp;",
    "    temp = a; a = b; b = temp;",
    '    printf("a = %d, b = %d\\n", a, b);',
    '    printf("int: %zu, double: %zu, char: %zu\\n", sizeof(int), sizeof(double), sizeof(char));',
    "    return 0;",
    "}"
  ].join("\n"),
  conditions: [
    "#include <stdio.h>",
    "",
    "int main() {",
    "    int score = 86;",
    "    if (score >= 90) {",
    '        printf("Grade: A\\n");',
    "    } else if (score >= 75) {",
    '        printf("Grade: B\\n");',
    "    } else {",
    '        printf("Grade: C\\n");',
    "    }",
    "    return 0;",
    "}"
  ].join("\n"),
  loops: [
    "#include <stdio.h>",
    "",
    "int main() {",
    "    int sum = 0;",
    "    for (int i = 1; i <= 5; i++) {",
    "        sum += i;",
    "    }",
    '    printf("sum = %d\\n", sum);',
    "    int n = 3;",
    "    while (n > 0) {",
    '        printf("n = %d\\n", n);',
    "        n--;",
    "    }",
    "    return 0;",
    "}"
  ].join("\n"),
  arraysPointers: [
    "#include <stdio.h>",
    "",
    "int main() {",
    "    int arr[4] = {10, 20, 30, 40};",
    "    int *ptr = arr;",
    '    printf("arr[0] = %d\\n", arr[0]);',
    '    printf("*ptr = %d\\n", *ptr);',
    '    printf("*(ptr + 2) = %d\\n", *(ptr + 2));',
    '    printf("sizeof(arr) = %zu\\n", sizeof(arr));',
    "    return 0;",
    "}"
  ].join("\n")
};

const course = [
  {
    id: 1,
    title: "Ներածություն",
    lessons: [
      {
        title: "Սկզբնական քայլեր",
        type: "steps",
        steps: [
          {
            title: "Սկսենք C ծրագրավորումը",
            html: `
              <p class="step-text">Բարի գալուստ C ծրագրավորման ինտերակտիվ դասընթաց։</p>
              <p class="step-text">Այս դասընթացը քայլ առ քայլ ընդգրկում է C լեզվի հիմունքները։ Ավարտին դուք վստահ կկարողանաք գրել, հասկանալ և գործարկել C ծրագրեր։</p>
            `
          },
          {
            title: "«Բարև, աշխարհ» ծրագիրը",
            html: `
              <div class="light-code-card">
                <pre id="pre-hello">#include &lt;stdio.h&gt;

int main() {
    printf("Hello, World!");
    return 0;
}</pre>
                <textarea id="editor-hello" class="inline-editor" style="display:none;">#include &lt;stdio.h&gt;

int main() {
    printf("Hello, World!");
    return 0;
}</textarea>
                <div class="try-row">
                  <button class="try-btn" type="button" data-inline-try="hello">Փորձիր ինքդ</button>
                  <button class="try-btn run" type="button" data-inline-run="hello" style="display:none;">▶ Գործարկել</button>
                </div>
              </div>
              <div class="output-box" id="output-hello">Hello, World!</div>
            `
          }
        ]
      },
      {
        title: "Հաստատուն արժեքներ և փոփոխականներ",
        type: "steps",
        steps: [
          {
            title: "Հաստատուն արժեքներ և փոփոխականներ",
            html: `
              <p class="step-text"><strong>Հաստատուն արժեքները</strong> ֆիքսված տվյալներ են՝ <code>5</code>, <code>-12.5</code>, <code>'c'</code>։</p>
              <p class="step-text"><strong>Փոփոխականները</strong> պահպանում են այդ արժեքները հիշողությունում։</p>
            `
          }
        ]
      },
      {
        title: "Տվյալների տիպեր",
        type: "steps",
        steps: [
          {
            title: "Ամփոփում․ Տվյալների տիպեր",
            html: `
              <table class="summary-table">
                <thead><tr><th>Տիպ</th><th>Չափ</th></tr></thead>
                <tbody>
                  <tr><td><code>int</code></td><td>4 բայթ</td></tr>
                  <tr><td><code>float</code></td><td>4 բայթ</td></tr>
                  <tr><td><code>double</code></td><td>8 բայթ</td></tr>
                  <tr><td><code>char</code></td><td>1 բայթ</td></tr>
                </tbody>
              </table>
            `
          }
        ]
      },
      {
        title: "Մուտք և ելք",
        type: "steps",
        steps: [
          {
            title: "printf() և scanf()",
            html: `
              <p class="step-text"><code>printf()</code>-ը տպում է ելքը, իսկ <code>scanf()</code>-ը կարդում է մուտքը (հասցեով՝ <code>&amp;var</code>)։</p>
            `
          }
        ]
      },
      {
        title: "Մեկնաբանություններ",
        type: "steps",
        steps: [
          {
            title: "Մեկտող և բազմատող մեկնաբանություններ",
            html: `
              <p class="step-text">Օգտագործեք <code>//</code> մեկ տողի և <code>/* ... */</code> բազմատող մեկնաբանությունների համար։</p>
            `
          }
        ]
      },
      {
        title: "Օպերատորներ",
        type: "steps",
        steps: [
          {
            title: "Թվաբանական և վերագրման օպերատորներ",
            html: `
              <p class="step-text"><code>+</code>, <code>-</code>, <code>*</code>, <code>/</code>, <code>%</code>, <code>++</code>, <code>--</code> և <code>+=</code>, <code>-=</code>, <code>*=</code>, <code>%=</code>։</p>
            `
          }
        ]
      },
      {
        title: "Տիպերի փոխակերպում",
        type: "steps",
        steps: [
          {
            title: "Implicit և Explicit (casting)",
            html: `
              <div class="light-code-card">
                <pre id="pre-tc-explicit">#include &lt;stdio.h&gt;
int main() {
    int a = 48, b = 7;
    double result = (double) a / b;
    printf("%lf", result); // 6.857143
    return 0;
}</pre>
                <textarea id="editor-tc-explicit" class="inline-editor" style="display:none;">#include &lt;stdio.h&gt;
int main() {
    int a = 48, b = 7;
    double result = (double) a / b;
    printf("%lf", result); // 6.857143
    return 0;
}</textarea>
                <div class="try-row">
                  <button class="try-btn" type="button" data-inline-try="tc-explicit">Փորձիր ինքդ</button>
                  <button class="try-btn run" type="button" data-inline-run="tc-explicit" style="display:none;">▶ Գործարկել</button>
                </div>
              </div>
              <div class="output-box" id="output-tc-explicit">6.857143</div>
            `
          }
        ]
      },
      {
        title: "Ներածության օրինակներ",
        type: "steps",
        steps: [
          {
            title: "Երկու թվերի արտադրյալը (Multiply numbers)",
            html: `
              <div class="light-code-card">
                <pre id="pre-ex-multiply">#include &lt;stdio.h&gt;
int main() {
    double number1, number2, product;
    printf("Enter two numbers: ");

    // take two inputs
    scanf("%lf %lf", &amp;number1, &amp;number2);

    product = number1 * number2;

    printf("Product = %lf", product);

    return 0;
}</pre>
                <textarea id="editor-ex-multiply" class="inline-editor" style="display:none;">#include &lt;stdio.h&gt;
int main() {
    double number1, number2, product;
    printf("Enter two numbers: ");

    // take two inputs
    scanf("%lf %lf", &amp;number1, &amp;number2);

    product = number1 * number2;

    printf("Product = %lf", product);

    return 0;
}</textarea>
                <div class="try-row">
                  <button class="try-btn" type="button" data-inline-try="ex-multiply">Փորձիր ինքդ</button>
                  <button class="try-btn run" type="button" data-inline-run="ex-multiply" style="display:none;">▶ Գործարկել</button>
                </div>
              </div>
              <div class="output-box" id="output-ex-multiply">Enter two numbers: 2.4
1.12
Product = 2.688000</div>
              <p class="step-text">Այստեղ օգտատիրոջ կողմից մուտքագրված երկու թվերը համապատասխանաբար պահվում են <code>number1</code> և <code>number2</code> փոփոխականներում։</p>
              <p class="step-text">Այնուհետև այդ թվերի արտադրյալը հաշվարկվում է և պահվում <code>product</code> փոփոխականում։ Վերջապես <code>product</code>-ը ցուցադրվում է էկրանին։</p>
            `
          },
          {
            title: "Տպել թիվը մինչև 2 տասնորդական նիշ",
            html: `
              <p class="step-text">Ինչպես գիտենք, <code>%lf</code>-ն օգտագործում ենք <code>double</code> տպելու համար, իսկ <code>%f</code>-ը՝ <code>float</code>։</p>
              <p class="step-text">Եթե մեզ անհրաժեշտ է տպել լողացող ստորակետով թվերը մինչև 2 տասնորդական նիշ, կարող ենք օգտագործել <code>%.2lf</code>-ը <code>double</code>-ի համար և <code>%.2f</code>-ը՝ <code>float</code>-ի համար։</p>
              <div class="light-code-card">
                <pre id="pre-ex-precision">#include &lt;stdio.h&gt;
int main() {
    double number1 = 45.5385;
    float number2 = 45.0;

    printf("%.2lf\\n", number1);
    // 45.54
    printf("%.2f\\n", number2);
    // 45.00

    return 0;
}</pre>
                <textarea id="editor-ex-precision" class="inline-editor" style="display:none;">#include &lt;stdio.h&gt;
int main() {
    double number1 = 45.5385;
    float number2 = 45.0;

    printf("%.2lf\\n", number1);
    // 45.54
    printf("%.2f\\n", number2);
    // 45.00

    return 0;
}</textarea>
                <div class="try-row">
                  <button class="try-btn" type="button" data-inline-try="ex-precision">Փորձիր ինքդ</button>
                  <button class="try-btn run" type="button" data-inline-run="ex-precision" style="display:none;">▶ Գործարկել</button>
                </div>
              </div>
              <div class="output-box" id="output-ex-precision">45.54
45.00</div>
            `
          },
          {
            title: "++ և -- օպերատորների կիրառում",
            html: `
              <p class="step-text"><code>++</code> օպերատորը ամբողջ թվային փոփոխականի արժեքը մեծացնում է 1-ով։ Նմանապես, <code>--</code> օպերատորը ամբողջ թվային փոփոխականի արժեքը փոքրացնում է 1-ով։</p>
              <div class="light-code-card">
                <pre id="pre-ex-incdec">#include &lt;stdio.h&gt;
int main() {
    int n1 = 5, n2 = 4;

    // increase value of n1 by 1
    ++n1;

    // decrease value of n2 by 1
    --n2;

    printf("n1 = %d\\n", n1);
    printf("n2 = %d", n2);

    return 0;
}</pre>
                <textarea id="editor-ex-incdec" class="inline-editor" style="display:none;">#include &lt;stdio.h&gt;
int main() {
    int n1 = 5, n2 = 4;

    // increase value of n1 by 1
    ++n1;

    // decrease value of n2 by 1
    --n2;

    printf("n1 = %d\\n", n1);
    printf("n2 = %d", n2);

    return 0;
}</textarea>
                <div class="try-row">
                  <button class="try-btn" type="button" data-inline-try="ex-incdec">Փորձիր ինքդ</button>
                  <button class="try-btn run" type="button" data-inline-run="ex-incdec" style="display:none;">▶ Գործարկել</button>
                </div>
              </div>
              <div class="output-box" id="output-ex-incdec">n1 = 6
n2 = 3</div>
              <p class="step-text"><strong>Նշումներ․</strong></p>
              <ul class="step-list">
                <li><code>++</code> և <code>--</code> օպերատորները կարող են օգտագործվել միայն ամբողջ թվերի հետ։</li>
                <li>Այս օպերատորները կարող են օգտագործվել նաև որպես վերջդիրներ (postfixes), օրինակ՝ <code>n1++</code> և <code>n2--</code>։</li>
              </ul>
            `
          },
          {
            title: "Փոփոխականների չափը՝ sizeof()",
            html: `
              <p class="step-text"><code>sizeof</code> օպերատորը թույլ է տալիս պարզել արժեքների և փոփոխականների չափը բայթերով։</p>
              <div class="light-code-card">
                <pre id="pre-ex-sizeof">#include &lt;stdio.h&gt;
int main() {
    int intType;
    float floatType;
    double doubleType;
    char charType;

    printf("int: %zu \\n", sizeof(intType));
    printf("float: %zu \\n", sizeof(floatType));
    printf("double: %zu \\n", sizeof(doubleType));
    printf("char: %zu", sizeof(charType));

    return 0;
}</pre>
                <textarea id="editor-ex-sizeof" class="inline-editor" style="display:none;">#include &lt;stdio.h&gt;
int main() {
    int intType;
    float floatType;
    double doubleType;
    char charType;

    printf("int: %zu \\n", sizeof(intType));
    printf("float: %zu \\n", sizeof(floatType));
    printf("double: %zu \\n", sizeof(doubleType));
    printf("char: %zu", sizeof(charType));

    return 0;
}</textarea>
                <div class="try-row">
                  <button class="try-btn" type="button" data-inline-try="ex-sizeof">Փորձիր ինքդ</button>
                  <button class="try-btn run" type="button" data-inline-run="ex-sizeof" style="display:none;">▶ Գործարկել</button>
                </div>
              </div>
              <div class="output-box" id="output-ex-sizeof">int: 4
float: 4
double: 8
char: 1</div>
            `
          },
          {
            title: "Երկու թվերի արժեքների փոխանակում (Swap Two Numbers)",
            html: `
              <div class="light-code-card">
                <pre id="pre-ex-swap">#include &lt;stdio.h&gt;
int main() {
    int a = 5, b = 10, temp;
    temp = a;
    a = b;
    b = temp;
    printf("a = %d, b = %d", a, b);
    return 0;
}</pre>
                <textarea id="editor-ex-swap" class="inline-editor" style="display:none;">#include &lt;stdio.h&gt;
int main() {
    int a = 5, b = 10, temp;
    temp = a;
    a = b;
    b = temp;
    printf("a = %d, b = %d", a, b);
    return 0;
}</textarea>
                <div class="try-row">
                  <button class="try-btn" type="button" data-inline-try="ex-swap">Փորձիր ինքդ</button>
                  <button class="try-btn run" type="button" data-inline-run="ex-swap" style="display:none;">▶ Գործարկել</button>
                </div>
              </div>
              <div class="output-box" id="output-ex-swap">a = 10, b = 5</div>
            `
          }
        ]
      },
      {
        title: "Անցնել թեստը",
        type: "quiz_pack",
        questions: [
          {
            question: "Այս կոդում ո՞րն է հաստատուն արժեքը (literal)։",
            code: "int age = 25;",
            options: ["Ա. age", "Բ. int", "Գ. 25", "Դ. age = 25;"],
            answerIndex: 2,
            correctExplanation: "25-ը լիտերալ է, որը ներկայացնում է ֆիքսված արժեքը։",
            optionExplanations: {
              0: "age-ը փոփոխականի անունն է, որը պահում է 25 տվյալը։",
              1: "int-ը տվյալների տիպ է։",
              3: "age = 25;-ը արժեքի վերագրման հրահանգ է։"
            }
          },
          {
            question: "Ինչո՞ւ ենք ներառում stdio.h գրադարանային ֆայլը։",
            code: "",
            options: ["Ա. main()", "Բ. printf()", "Գ. return 0", "Դ. Վերը նշված բոլորը"],
            answerIndex: 1,
            correctExplanation: "stdio.h գրադարանային ֆայլը տրամադրում է printf() ֆունկցիան։",
            optionExplanations: {
              0: "main() ֆունկցիայի համար stdio.h պարտադիր չէ։",
              2: "return 0-ն ավարտում է ծրագիրը։",
              3: "Միայն printf()-ի համար է։"
            }
          },
          {
            question: "Ո՞րն է օգտատիրոջից int տիպի մուտք ստանալու ճիշտ եղանակը։",
            code: "",
            options: [
              'Ա. scanf("%d", &var);',
              'Բ. printf("%d", var);',
              "Գ. var = 25;",
              'Դ. printf("Enter the value");'
            ],
            answerIndex: 0,
            correctExplanation: "scanf()-ը կարդում է մուտքը և պահում փոփոխականում՝ օգտագործելով &։",
            optionExplanations: {
              1: "printf()-ը տպում է արժեքը։",
              2: "var = 25;-ը վերագրում է 25։",
              3: "printf()-ը տպում է տեքստ։"
            }
          },
          {
            question: "Ո՞ր ֆորմատավորիչն է օգտագործվում double փոփոխականների համար։",
            code: "",
            options: ["Ա. %f", "Բ. %d", "Գ. %c", "Դ. %lf"],
            answerIndex: 3,
            correctExplanation: "%lf ֆորմատավորիչն օգտագործվում է double տիպի համար։",
            optionExplanations: {
              0: "%f-ը հիմնականում float-ի համար է։",
              1: "%d-ն ամբողջ թվերի համար է։",
              2: "%c-ն սիմվոլների համար է։"
            }
          },
          {
            question: "Ո՞րն է այս կոդի ճիշտ ելքը։",
            code: `#include <stdio.h>
int main() {
    int x = 10;
    printf("%d ", x);
    x = x + 9;
    printf(" %d", x);
    return 0;
}`,
            options: ["Ա. 10  10", "Բ. 10  9", "Գ. 10  19", "Դ. 19  19"],
            answerIndex: 2,
            correctExplanation: "Սկզբում տպվում է 10, ապա x-ը դառնում է 19 և տպվում է 19։",
            optionExplanations: {
              0: "x-ի արժեքը փոխվում է x = x + 9-ով։",
              1: "9-ը հավելվում է x-ին։",
              3: "Առաջին printf()-ը տպում է 10։"
            }
          },
          {
            question: "Ի՞նչ տվյալների տիպ ունի x փոփոխականը։",
            code: `int x = 5;
float a = x;`,
            options: ["Ա. float", "Բ. void", "Գ. int", "Դ. Ե՛վ 1-ը, և՛ 2-ը"],
            answerIndex: 2,
            correctExplanation: "x-ը հայտարարված է որպես int։",
            optionExplanations: {
              0: "float տիպի է a-ն։",
              1: "void-ը դատարկ տիպ է։",
              3: "x-ն ունի միայն int տիպ։"
            }
          },
          {
            question: "Ո՞րն է այս կոդի ելքը։",
            code: `#include <stdio.h>
int main() {
    int a = 5, b = 3, result;
    result = (a * 2) - (b * 3);
    printf("%d", result);
    return 0;
}`,
            options: ["Ա. 1", "Բ. 9", "Գ. 10", "Դ. Նշվածներից ոչ մեկը"],
            answerIndex: 0,
            correctExplanation: "(5 * 2) - (3 * 3) = 10 - 9 = 1։",
            optionExplanations: {
              1: "9-ը միայն b * 3-ն է։",
              2: "10-ը միայն a * 2-ն է։",
              3: "Ճիշտ արժեքը 1-ն է։"
            }
          }
        ]
      }
    ]
  },
  {
    id: 2,
    title: "Կառավարման հոսք",
    lessons: [
      { title: "if / else", type: "lesson", body: "Պայմանական ճյուղավորում։", code: '#include <stdio.h>\nint main() { int x = 10; if (x > 0) printf("Drakan\\n"); return 0; }' },
      { title: "for ցիկլ", type: "lesson", body: "Հաշվարկված կրկնություններ։", code: '#include <stdio.h>\nint main() { for (int i = 0; i < 3; i++) printf("%d ", i); return 0; }' }
    ]
  },
  {
    id: 3,
    title: "Ֆունկցիաներ",
    lessons: [
      { title: "Ֆունկցիաների հիմունքներ", type: "lesson", body: "Ֆունկցիաների կանչ և վերադարձ։", code: '#include <stdio.h>\nint main() { printf("Sum = %d\\n", 10); return 0; }' }
    ]
  },
  {
    id: 4,
    title: "Զանգվածներ և ցուցիչներ",
    lessons: [
      { title: "Միաչափ զանգվածներ", type: "lesson", body: "Ինդեքսավորում [] փակագծերով։", code: '#include <stdio.h>\nint main() { int arr[3] = {10, 20, 30}; printf("%d", arr[0]); return 0; }' }
    ]
  }
];

const practiceTasks = Array.from({ length: 32 }, (_, idx) => {
  const n = idx + 1;
  return {
    id: `task-${n}`,
    level: n % 3 === 0 ? "Բարդ" : n % 2 === 0 ? "Միջին" : "Հեշտ",
    title: `Առաջադրանք ${n}`,
    description: `Տպեք «Task ${n}»։`,
    expectedOutput: `Task ${n}`,
    hint: `printf("Task ${n}");`,
    starterCode: `#include <stdio.h>\n\nint main() {\n    return 0;\n}`
  };
});

function safeLoadJson(key) {
  try {
    const parsed = JSON.parse(localStorage.getItem(key) || "{}");
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch (_) {
    return {};
  }
}

function safeSaveJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (_) {}
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function simulateCOutput(code) {
  const matches = [...String(code || "").matchAll(/printf\s*\(\s*"([^"]*)"/g)];
  return matches.map(m => m[1].replace(/\\n/g, "\n")).join("") || "Կոդում printf() չի գտնվել։";
}

let completed = safeLoadJson("c_learn_done");
let practiceDone = safeLoadJson("c_learn_practice_done");
let activeChapterId = 1;
let expandedLessonIdx = 0;
let activeStepIdx = 0;
let activeQuizIndex = 0;
let quizSelections = {};
let activeTaskIndex = 0;
let practiceStatus = null;
let playgroundCode = C_PRESETS.basics;
let playgroundOutput = "Սպասում է գործարկմանը…";

function setChromeMode(isReader) {
  document.querySelector(".app")?.classList.toggle("reader-mode", isReader);
  document.getElementById("top-header")?.classList.toggle("hidden", isReader);
  document.getElementById("bottom-nav")?.classList.toggle("hidden", isReader);
}

function getChapterPercent(ch) {
  const done = ch.lessons.filter((_, i) => completed[`${ch.id}-${i}`]).length;
  return ch.lessons.length ? Math.round((done / ch.lessons.length) * 100) : 0;
}

function updateTotalProgress() {
  const total = course.reduce((s, ch) => s + ch.lessons.length, 0);
  const done = course.reduce((s, ch) => s + ch.lessons.filter((_, i) => completed[`${ch.id}-${i}`]).length, 0);
  const pct = total ? Math.round((done / total) * 100) : 0;
  const textEl = document.getElementById("total-progress-text");
  const fillEl = document.getElementById("total-progress-fill");
  if (textEl) textEl.textContent = `${pct}% ավարտված`;
  if (fillEl) fillEl.style.width = `${pct}%`;
}

function setActiveNav(view) {
  document.querySelectorAll(".nav-btn").forEach(btn => btn.classList.toggle("active", btn.dataset.view === view));
}

function bindInlineEditors() {
  document.querySelectorAll("[data-inline-try]").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.inlineTry;
      const pre = document.getElementById(`pre-${id}`);
      const editor = document.getElementById(`editor-${id}`);
      const runBtn = document.querySelector(`[data-inline-run="${id}"]`);
      if (!pre || !editor || !runBtn) return;
      pre.style.display = "none";
      editor.style.display = "block";
      btn.style.display = "none";
      runBtn.style.display = "inline-block";
    });
  });
  document.querySelectorAll("[data-inline-run]").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.inlineRun;
      const editor = document.getElementById(`editor-${id}`);
      const out = document.getElementById(`output-${id}`);
      if (editor && out) out.textContent = simulateCOutput(editor.value);
    });
  });
}

function renderChapters() {
  setChromeMode(false);
  setActiveNav("chapters");
  const container = document.getElementById("view-container");
  if (!container) return;
  container.innerHTML = `
    <div class="section-sub">Բոլոր գլուխները</div>
    <h1 class="section-title">C հիմունքներ</h1>
    ${course.map(ch => `
      <div class="chapter-card ${ch.id === activeChapterId ? "active" : ""}" data-chapter-id="${ch.id}">
        <div class="chapter-title">#${ch.id} ${ch.title}</div>
        <div class="ring" style="--pct: ${getChapterPercent(ch)}%"><span>${getChapterPercent(ch)}%</span></div>
      </div>
    `).join("")}
  `;
  container.querySelectorAll(".chapter-card").forEach(card => {
    card.addEventListener("click", () => {
      activeChapterId = Number(card.dataset.chapterId);
      expandedLessonIdx = 0;
      renderLessons();
    });
  });
  updateTotalProgress();
}

function renderLessons() {
  setChromeMode(false);
  setActiveNav("lessons");
  const ch = course.find(c => c.id === activeChapterId) || course[0];
  const container = document.getElementById("view-container");
  if (!container || !ch) return;
  container.innerHTML = `
    <div class="top-bar-actions">
      <button class="back-btn" type="button" id="back-to-chapters-btn">← Գլուխներ</button>
      <span class="section-sub">${getChapterPercent(ch)}% ավարտված</span>
    </div>
    <div class="section-sub">Գլուխ ${ch.id}․</div>
    <h1 class="section-title">${ch.title}</h1>
    <div class="timeline-card">
      ${ch.lessons.map((lesson, i) => {
        const key = `${ch.id}-${i}`;
        const isDone = !!completed[key];
        const isExpanded = i === expandedLessonIdx;
        return `
          <div class="lesson-item" data-lesson-idx="${i}">
            <div class="check-circle ${isDone ? "done" : ""}" data-toggle-key="${key}">${isDone ? "✓" : ""}</div>
            <div class="lesson-body">
              <div class="lesson-name">${lesson.title}</div>
              ${isExpanded ? `<button class="lesson-cta" type="button" data-open-lesson="${i}">${lesson.type === "quiz_pack" ? "Սկսել թեստը" : "Բացել դասը"}</button>` : ""}
            </div>
          </div>
        `;
      }).join("")}
    </div>
  `;
  document.getElementById("back-to-chapters-btn")?.addEventListener("click", renderChapters);
  container.querySelectorAll(".lesson-item").forEach(item => {
    item.addEventListener("click", () => {
      expandedLessonIdx = Number(item.dataset.lessonIdx);
      renderLessons();
    });
  });
  container.querySelectorAll("[data-toggle-key]").forEach(circle => {
    circle.addEventListener("click", e => {
      e.stopPropagation();
      completed[circle.dataset.toggleKey] = !completed[circle.dataset.toggleKey];
      safeSaveJson("c_learn_done", completed);
      renderLessons();
    });
  });
  container.querySelectorAll("[data-open-lesson]").forEach(btn => {
    btn.addEventListener("click", e => {
      e.stopPropagation();
      activeQuizIndex = 0;
      openLessonReader(ch.id, Number(btn.dataset.openLesson), 0);
    });
  });
  updateTotalProgress();
}

function renderQuizPack(ch, lessonIdx, lesson) {
  const container = document.getElementById("view-container");
  if (!container) return;
  const qIdx = Math.max(0, Math.min(activeQuizIndex, lesson.questions.length - 1));
  activeQuizIndex = qIdx;
  const q = lesson.questions[qIdx];
  const selected = quizSelections[qIdx];
  const hasAnswered = typeof selected === "number";
  const isCorrect = hasAnswered && selected === q.answerIndex;
  const solvedCount = lesson.questions.filter((item, i) => quizSelections[i] === item.answerIndex).length;

  let feedbackHtml = "";
  if (hasAnswered) {
    feedbackHtml = isCorrect
      ? `<div class="feedback-box"><strong>Ճիշտ է․</strong> ${escapeHtml(q.correctExplanation)}</div>`
      : `<div class="feedback-box error"><strong>Սխալ պատասխան․</strong> ${escapeHtml(q.optionExplanations?.[selected] || "Տարբերակը սխալ է։")}</div>`;
  }

  container.innerHTML = `
    <div class="top-bar-actions">
      <button class="back-btn" type="button" id="quiz-back-btn">← Գլուխ ${ch.id}</button>
      <span class="section-sub">Հարց ${qIdx + 1} / ${lesson.questions.length} • Ճիշտ՝ ${solvedCount}</span>
    </div>
    <h1 class="section-title">${lesson.title}</h1>
    <div class="quiz-stepper">
      ${lesson.questions.map((item, i) => `<button class="quiz-pill ${i === qIdx ? "active" : ""} ${quizSelections[i] === item.answerIndex ? "solved" : ""}" type="button" data-q-pill="${i}">${i + 1}</button>`).join("")}
    </div>
    <div class="lesson-card">
      <p class="lesson-text"><strong>${escapeHtml(q.question)}</strong></p>
      ${q.code ? `<div class="code-box">${escapeHtml(q.code)}</div>` : ""}
      ${q.options.map((opt, idx) => {
        let cls = "quiz-option";
        if (hasAnswered) {
          if (idx === q.answerIndex) cls += " correct";
          else if (idx === selected) cls += " wrong";
        }
        return `<button class="${cls}" type="button" data-opt-idx="${idx}">${escapeHtml(opt)}</button>`;
      }).join("")}
      ${feedbackHtml}
      <div class="task-actions">
        ${hasAnswered && !isCorrect ? `<button class="secondary-btn" type="button" id="quiz-retry-btn">Կրկին փորձել</button>` : ""}
        ${qIdx > 0 ? `<button class="secondary-btn" type="button" id="quiz-prev-btn">← Նախորդը</button>` : ""}
        ${qIdx + 1 < lesson.questions.length ? `<button class="primary-btn" type="button" id="quiz-next-btn">Հաջորդ հարցը →</button>` : `<button class="primary-btn" type="button" id="quiz-finish-btn">Ավարտել թեստը</button>`}
      </div>
    </div>
  `;

  document.getElementById("quiz-back-btn")?.addEventListener("click", renderLessons);
  container.querySelectorAll("[data-q-pill]").forEach(btn => btn.addEventListener("click", () => {
    activeQuizIndex = Number(btn.dataset.qPill);
    renderQuizPack(ch, lessonIdx, lesson);
  }));
  container.querySelectorAll(".quiz-option").forEach(btn => btn.addEventListener("click", () => {
    quizSelections[qIdx] = Number(btn.dataset.optIdx);
    if (lesson.questions.every((item, i) => quizSelections[i] === item.answerIndex)) {
      completed[`${ch.id}-${lessonIdx}`] = true;
      safeSaveJson("c_learn_done", completed);
      updateTotalProgress();
    }
    renderQuizPack(ch, lessonIdx, lesson);
  }));
  document.getElementById("quiz-retry-btn")?.addEventListener("click", () => {
    delete quizSelections[qIdx];
    renderQuizPack(ch, lessonIdx, lesson);
  });
  document.getElementById("quiz-prev-btn")?.addEventListener("click", () => {
    activeQuizIndex = Math.max(0, qIdx - 1);
    renderQuizPack(ch, lessonIdx, lesson);
  });
  document.getElementById("quiz-next-btn")?.addEventListener("click", () => {
    activeQuizIndex = Math.min(lesson.questions.length - 1, qIdx + 1);
    renderQuizPack(ch, lessonIdx, lesson);
  });
  document.getElementById("quiz-finish-btn")?.addEventListener("click", renderLessons);
}

function openLessonReader(chapterId, lessonIdx, stepIdx = 0) {
  activeChapterId = chapterId;
  expandedLessonIdx = lessonIdx;
  activeStepIdx = stepIdx;
  const ch = course.find(c => c.id === chapterId) || course[0];
  const lesson = ch.lessons[lessonIdx] || ch.lessons[0];
  const container = document.getElementById("view-container");
  if (!container || !lesson) return;

  if (lesson.type === "steps") {
    setChromeMode(true);
    const step = lesson.steps[stepIdx] || lesson.steps[0];
    const isLast = stepIdx === lesson.steps.length - 1;
    container.innerHTML = `
      <div class="step-reader">
        <div class="step-progress-bar">${lesson.steps.map((_, i) => `<div class="step-segment ${i <= stepIdx ? "filled" : ""}"></div>`).join("")}</div>
        <div class="step-content"><h1 class="step-title">${step.title}</h1>${step.html}</div>
        <div class="step-footer">
          <div class="footer-icons">
            <button class="icon-btn" type="button" id="reader-close-btn">✕</button>
            <button class="icon-btn" type="button" id="reader-prev-btn" ${stepIdx === 0 ? 'disabled style="opacity:0.35;"' : ""}>←</button>
          </div>
          <button class="next-btn ${isLast ? "finish" : ""}" type="button" id="reader-next-btn">${isLast ? "Ավարտել" : "Հաջորդը"}</button>
        </div>
      </div>
    `;
    bindInlineEditors();
    document.getElementById("reader-close-btn")?.addEventListener("click", renderLessons);
    document.getElementById("reader-prev-btn")?.addEventListener("click", () => {
      if (activeStepIdx > 0) openLessonReader(chapterId, lessonIdx, activeStepIdx - 1);
    });
    document.getElementById("reader-next-btn")?.addEventListener("click", () => {
      if (isLast) {
        completed[`${chapterId}-${lessonIdx}`] = true;
        safeSaveJson("c_learn_done", completed);
        renderLessons();
      } else {
        openLessonReader(chapterId, lessonIdx, activeStepIdx + 1);
      }
    });
    return;
  }

  setChromeMode(false);
  if (lesson.type === "quiz_pack") {
    renderQuizPack(ch, lessonIdx, lesson);
    return;
  }

  container.innerHTML = `
    <div class="top-bar-actions">
      <button class="back-btn" type="button" id="lesson-back-btn">← Գլուխ ${ch.id}</button>
      <button class="secondary-btn" type="button" id="open-in-editor-btn">Փորձել խմբագրիչում</button>
    </div>
    <h1 class="section-title">${lesson.title}</h1>
    <div class="lesson-card">
      <p class="lesson-text">${lesson.body}</p>
      <div class="code-box">${escapeHtml(lesson.code)}</div>
      <button class="primary-btn" type="button" id="mark-done-btn">Նշել որպես ավարտված</button>
    </div>
  `;
  document.getElementById("lesson-back-btn")?.addEventListener("click", renderLessons);
  document.getElementById("open-in-editor-btn")?.addEventListener("click", () => {
    playgroundCode = lesson.code;
    renderPlayground();
  });
  document.getElementById("mark-done-btn")?.addEventListener("click", () => {
    completed[`${chapterId}-${lessonIdx}`] = true;
    safeSaveJson("c_learn_done", completed);
    renderLessons();
  });
}

function renderPractice(customCode = null) {
  setChromeMode(false);
  setActiveNav("practice");
  const task = practiceTasks[activeTaskIndex] || practiceTasks[0];
  const doneCount = practiceTasks.filter(t => practiceDone[t.id]).length;
  const isSolved = !!practiceDone[task.id];
  const codeValue = customCode !== null ? customCode : task.starterCode;
  const container = document.getElementById("view-container");
  if (!container) return;

  container.innerHTML = `
    <div class="section-sub">Առաջադրանք ${activeTaskIndex + 1} / ${practiceTasks.length} • Լուծված է ${doneCount}-ը</div>
    <h1 class="section-title">Գործնական աշխատանք</h1>
    <div class="task-stepper">${practiceTasks.map((t, i) => `<div class="task-step-pill ${practiceDone[t.id] ? "done" : i === activeTaskIndex ? "current" : ""}"></div>`).join("")}</div>
    <div class="lesson-card ${isSolved ? "completed-task" : ""}">
      <div class="task-header"><div class="chapter-title">${task.title}</div><span class="task-badge ${isSolved ? "done" : ""}">${isSolved ? "✓ Լուծված" : task.level}</span></div>
      <p class="lesson-text">${task.description}</p>
      <textarea id="practice-editor" class="code-editor">${escapeHtml(codeValue)}</textarea>
      <div class="task-actions">
        <button class="primary-btn" type="button" id="practice-check-btn">▶ Ստուգել</button>
        <button class="secondary-btn" type="button" id="practice-hint-btn">Հուշում</button>
        <button class="secondary-btn" type="button" id="practice-reset-btn">Վերականգնել</button>
      </div>
      ${practiceStatus ? `<div class="status-banner ${practiceStatus.ok ? "ok" : "warn"}">${escapeHtml(practiceStatus.message)}</div>` : ""}
    </div>
  `;

  document.getElementById("practice-check-btn")?.addEventListener("click", () => {
    const val = document.getElementById("practice-editor")?.value || "";
    const out = simulateCOutput(val);
    if (out === task.expectedOutput) {
      practiceDone[task.id] = true;
      safeSaveJson("c_learn_practice_done", practiceDone);
      practiceStatus = { ok: true, message: "Ճիշտ է։" };
    } else {
      practiceStatus = { ok: false, message: `Ակնկալվում էր՝ «${task.expectedOutput}»։` };
    }
    renderPractice(val);
  });
  document.getElementById("practice-hint-btn")?.addEventListener("click", () => {
    const val = document.getElementById("practice-editor")?.value || codeValue;
    practiceStatus = { ok: false, message: `Հուշում․ ${task.hint}` };
    renderPractice(val);
  });
  document.getElementById("practice-reset-btn")?.addEventListener("click", () => {
    practiceStatus = null;
    renderPractice(task.starterCode);
  });
  updateTotalProgress();
}

function renderPlayground() {
  setChromeMode(false);
  setActiveNav("code");
  const container = document.getElementById("view-container");
  if (!container) return;

  container.innerHTML = `
    <div class="section-sub">C լեզվի խմբագրիչ</div>
    <h1 class="section-title">C կոդի փորձադաշտ</h1>
    <div class="preset-row" id="c-presets">
      <button class="preset-btn" type="button" data-preset="basics">Հիմունքներ</button>
      <button class="preset-btn" type="button" data-preset="precisionIncDec">%.2lf &amp; ++/--</button>
      <button class="preset-btn" type="button" data-preset="sizeofSwap">sizeof &amp; Swap</button>
      <button class="preset-btn" type="button" data-preset="conditions">if / else</button>
      <button class="preset-btn" type="button" data-preset="loops">for / while</button>
      <button class="preset-btn" type="button" data-preset="arraysPointers">Զանգված</button>
    </div>
    <textarea id="c-editor" class="code-editor">${escapeHtml(playgroundCode)}</textarea>
    <div class="task-actions">
      <button class="primary-btn" type="button" id="run-c-btn">▶ Գործարկել</button>
      <button class="secondary-btn" type="button" id="clear-c-btn">Մաքրել</button>
    </div>
    <div class="output-panel">
      <div class="output-panel-header"><span>ԵԼՔ (STDOUT)</span><span>Պատրաստ է</span></div>
      <pre id="c-output">${escapeHtml(playgroundOutput)}</pre>
    </div>
  `;

  document.getElementById("run-c-btn")?.addEventListener("click", () => {
    playgroundCode = document.getElementById("c-editor")?.value || playgroundCode;
    playgroundOutput = simulateCOutput(playgroundCode);
    renderPlayground();
  });
  document.getElementById("clear-c-btn")?.addEventListener("click", () => {
    playgroundOutput = "Սպասում է գործարկմանը…";
    renderPlayground();
  });
  document.getElementById("c-presets")?.addEventListener("click", e => {
    const key = e.target.closest(".preset-btn")?.dataset.preset;
    if (key && C_PRESETS[key]) {
      playgroundCode = C_PRESETS[key];
      playgroundOutput = "Սպասում է գործարկմանը…";
      renderPlayground();
    }
  });
  updateTotalProgress();
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const view = btn.dataset.view;
      if (view === "chapters") renderChapters();
      else if (view === "lessons") renderLessons();
      else if (view === "practice") { practiceStatus = null; renderPractice(); }
      else if (view === "code") renderPlayground();
    });
  });
  renderChapters();
});
