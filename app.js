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
              <p class="step-text"><code>++</code> և <code>--</code> օպերատորների մասին ավելին իմանալու համար Google-ում որոնեք <code>"increment and decrement operators"</code>։</p>
            `
          },
          {
            title: "Փոփոխականների չափը՝ sizeof()",
            html: `
              <p class="step-text">Գոյություն ունի <code>sizeof</code> անունով օպերատոր, որը թույլ է տալիս պարզել արժեքների և փոփոխականների չափը։ Դրա շարահյուսությունն է՝</p>
              <div class="light-code-card">
                <pre>sizeof (variable)</pre>
              </div>
              <p class="step-text"><code>sizeof</code> օպերատորի վերադարձրած արդյունքը տպելու համար օգտագործում ենք կամ <code>%lu</code>, կամ <code>%zu</code> ֆորմատավորիչը։</p>
              <div class="light-code-card">
                <pre id="pre-ex-sizeof">#include &lt;stdio.h&gt;
int main() {
    int intType;
    long int longType;
    float floatType;
    double doubleType;
    char charType;

    // sizeof gives the size in bytes
    printf("int: %zu \\n", sizeof(intType));
    printf("float: %zu \\n", sizeof(floatType));
    printf("double: %zu \\n", sizeof(doubleType));
    printf("char: %zu", sizeof(charType));

    return 0;
}</pre>
                <textarea id="editor-ex-sizeof" class="inline-editor" style="display:none;">#include &lt;stdio.h&gt;
int main() {
    int intType;
    long int longType;
    float floatType;
    double doubleType;
    char charType;

    // sizeof gives the size in bytes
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

    // swapping numbers
    temp = a;
    a = b;
    b = temp;

    printf("a = %d, b = %d", a, b);
}

// Output: a = 10, b = 5</pre>
                <textarea id="editor-ex-swap" class="inline-editor" style="display:none;">#include &lt;stdio.h&gt;
int main() {
    int a = 5, b = 10, temp;

    // swapping numbers
    temp = a;
    a = b;
    b = temp;

    printf("a = %d, b = %d", a, b);
}

// Output: a = 10, b = 5</textarea>
                <div class="try-row">
                  <button class="try-btn" type="button" data-inline-try="ex-swap">Փորձիր ինքդ</button>
                  <button class="try-btn run" type="button" data-inline-run="ex-swap" style="display:none;">▶ Գործարկել</button>
                </div>
              </div>
              <p class="step-text">Ծրագրում օգտագործել ենք <code>temp</code> փոփոխականը՝ <code>a</code>-ի արժեքը ժամանակավոր պահելու համար՝ <code>temp = a;</code>։</p>
              <p class="step-text">Այնուհետև <code>b</code>-ի արժեքը վերագրվում է <code>a</code>-ին՝ <code>a = b;</code>։</p>
              <p class="step-text">Վերջապես <code>temp</code>-ը (որը պահում է <code>a</code>-ի սկզբնական արժեքը) վերագրվում է <code>b</code>-ին՝ <code>b = temp;</code>։</p>
              <p class="step-text">Հաջորդիվ կսկսենք նոր գլուխ՝ որոշումների կայացման (decision making) և ցիկլերի (loops) մասին։ Այս երկու հասկացությունները սովորելուց հետո կկարողանանք ստեղծել բազմաթիվ հետաքրքիր ծրագրեր։</p>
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
              1: "int-ը տվյալների տիպ է։ Այն ցույց է տալիս, որ age-ը կարող է պահել միայն ամբողջ թվային տվյալներ (օրինակ՝ double, string և այլն)։",
              3: "Օգտագործում ենք age = 25; շարահյուսությունը՝ փոփոխականին արժեք վերագրելու համար։ Օրինակ՝ name = \"Programiz\"։"
            }
          },
          {
            question: "Ինչո՞ւ ենք ներառում stdio.h գրադարանային ֆայլը։",
            code: "",
            options: ["Ա. main()", "Բ. printf()", "Գ. return 0", "Դ. Վերը նշված բոլորը"],
            answerIndex: 1,
            correctExplanation: "Այս գրադարանային ֆայլը տրամադրում է printf() ֆունկցիան։ Այն օգտագործվում է չակերտների մեջ գտնվող տողը տպելու համար։",
            optionExplanations: {
              0: "Բոլոր վավեր C ծրագրերը պետք է ունենան main() ֆունկցիան։ Դա օգտագործելու համար stdio.h գրադարանային ֆայլը պարտադիր չէ։",
              2: "return 0 հրահանգը ավարտում է C ծրագիրը։",
              3: "Մենք ներառում ենք stdio.h գրադարանային ֆայլը՝ printf() ֆունկցիան օգտագործելու համար։"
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
            correctExplanation: "scanf() ֆունկցիան վերցնում է մուտքը օգտատիրոջից և պահում փոփոխականում։ Որպեսզի scanf()-ը ճիշտ աշխատի, փոփոխականի անունից առաջ պետք է օգտագործել &։",
            optionExplanations: {
              1: "printf() ֆունկցիան տպում է var անունով փոփոխականում առկա արժեքը։",
              2: "var = 25; հրահանգը 25 արժեքը վերագրում է var փոփոխականին։",
              3: "printf() ֆունկցիան տպում է չակերտների ներսում գտնվող տողը։"
            }
          },
          {
            question: "Ո՞ր ֆորմատավորիչն է օգտագործվում double փոփոխականների համար։",
            code: "",
            options: ["Ա. %f", "Բ. %d", "Գ. %c", "Դ. %lf"],
            answerIndex: 3,
            correctExplanation: "%lf ֆորմատավորիչն օգտագործվում է double տիպի փոփոխականների մուտքագրման և ելքագրման համար։",
            optionExplanations: {
              0: "%f-ը հիմնականում օգտագործվում է float տիպի համար։",
              1: "%d-ն օգտագործվում է ամբողջ թվերի (int) համար։",
              2: "%c-ն օգտագործվում է սիմվոլների (char) համար։"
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
            correctExplanation: "Սկզբում տպվում է x-ի արժեքը (10), ապա x = x + 9 արտահայտությամբ դառնում է 19 և տպվում է 19։",
            optionExplanations: {
              0: "x-ի արժեքը փոխվում է x = x + 9 հրահանգով, ուստի երկրորդ արժեքը 10 չէ։",
              1: "9-ը միայն հավելվում է x-ին, այլ ոչ թե դառնում վերջնական արժեքը։",
              3: "Առաջին printf()-ը տպում է 10՝ մինչև գումարումը։"
            }
          },
          {
            question: "Ի՞նչ տվյալների տիպ ունի x փոփոխականը։",
            code: `int x = 5;
float a = x;`,
            options: ["Ա. float", "Բ. void", "Գ. int", "Դ. Ե՛վ 1-ը, և՛ 2-ը"],
            answerIndex: 2,
            correctExplanation: "x փոփոխականը հայտարարված է որպես int, իսկ a-ն՝ float (x-ի արժեքը ոչ բացահայտ փոխակերպվում է float-ի)։",
            optionExplanations: {
              0: "float տիպի է a փոփոխականը, ոչ թե x-ը։",
              1: "void-ը դատարկ տիպ է, այստեղ կիրառված չէ։",
              3: "x-ն ունի միայն մեկ տիպ՝ int։"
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
              1: "9-ը միայն (b * 3) արտահայտության արժեքն է։",
              2: "10-ը միայն (a * 2) արտահայտության արժեքն է։",
              3: "Ճիշտ հաշվարկված արժեքը առկա է տարբերակներում (1)։"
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
      { title: "if / else", type: "lesson", body: "Պայմանական ճյուղավորում՝ ձևավոր փակագծերի ({}) բլոկով։", code: '#include <stdio.h>\n\nint main() {\n    int x = 10;\n    if (x > 0) {\n        printf("Drakan\\n");\n    }\n    return 0;\n}' },
      { title: "for ցիկլ", type: "lesson", body: "Կիրառվում է, երբ կրկնությունների քանակը հայտնի է։", code: '#include <stdio.h>\n\nint main() {\n    for (int i = 0; i < 3; i++) {\n        printf("%d ", i);\n    }\n    return 0;\n}' }
    ]
  },
  {
    id: 3,
    title: "Ֆունկցիաներ",
    lessons: [
      { title: "Ֆունկցիաների հիմունքներ", type: "lesson", body: "Ֆունկցիաները օգտագործում են սովորական փակագծեր () արգումենտների համար։", code: '#include <stdio.h>\n\nint main() {\n    int a = 4, b = 6;\n    printf("Sum = %d\\n", a + b);\n    return 0;\n}' }
    ]
  },
  {
    id: 4,
    title: "Զանգվածներ և ցուցիչներ",
    lessons: [
      { title: "Միաչափ զանգվածներ", type: "lesson", body: "Ինդեքսավորումը կատարվում է ուղիղ փակագծերով ([])։", code: '#include <stdio.h>\n\nint main() {\n    int arr[3] = {10, 20, 30};\n    printf("arr[0] = %d\\n", arr[0]);\n    return 0;\n}' }
    ]
  }
];

const practiceTasks = [
  { id: "task-1", level: "Հեշտ", title: "Առաջադրանք 1․ Ողջույնի տպում", description: "Տպեք «Barev Hayastan!» տեքստը։", expectedOutput: "Barev Hayastan!", hint: 'Օգտագործեք printf("Barev Hayastan!");', starterCode: '#include <stdio.h>\n\nint main() {\n    return 0;\n}' },
  { id: "task-2", level: "Հեշտ", title: "Առաջադրանք 2․ Նոր տող (\\n)", description: "Տպեք «Line 1»-ը առաջին տողում և «Line 2»-ը երկրորդ տողում։", expectedOutput: "Line 1\nLine 2", hint: 'Օգտագործեք printf("Line 1\\nLine 2");', starterCode: '#include <stdio.h>\n\nint main() {\n    return 0;\n}' },
  { id: "task-3", level: "Հեշտ", title: "Առաջադրանք 3․ int փոփոխականի տպում", description: "Տպեք «Tariq: 25»։", expectedOutput: "Tariq: 25", hint: 'printf("Tariq: %d", age);', starterCode: "#include <stdio.h>\n\nint main() {\n    int age = 25;\n    return 0;\n}" },
  { id: "task-4", level: "Հեշտ", title: "Առաջադրանք 4․ char սիմվոլի տպում", description: "Տպեք «Tar: h»։", expectedOutput: "Tar: h", hint: 'printf("Tar: %c", c);', starterCode: "#include <stdio.h>\n\nint main() {\n    char c = 'h';\n    return 0;\n}" },
  { id: "task-5", level: "Միջին", title: "Առաջադրանք 5․ Մի քանի փոփոխական", description: "Տպեք «age: 25, score: 95.50»։", expectedOutput: "age: 25, score: 95.50", hint: 'printf("age: %d, score: %.2f", age, score);', starterCode: "#include <stdio.h>\n\nint main() {\n    int age = 25;\n    double score = 95.5;\n    return 0;\n}" },
  { id: "task-6", level: "Միջին", title: "Առաջադրանք 6․ scanf() և մեկնաբանություն", description: "Կարդացեք id-ն և տպեք «id = 25»։", expectedOutput: "id = 25", hint: 'scanf("%d", &id);', starterCode: '#include <stdio.h>\n\nint main() {\n    int id;\n    return 0;\n}' },
  { id: "task-7", level: "Միջին", title: "Առաջադրանք 7․ for ցիկլ", description: "Տպեք «1 2 3 4 5 »։", expectedOutput: "1 2 3 4 5 ", hint: 'for (int i = 1; i <= 5; i++) printf("%d ", i);', starterCode: '#include <stdio.h>\n\nint main() {\n    return 0;\n}' },
  { id: "task-8", level: "Միջին", title: "Առաջադրանք 8․ if / else պայման", description: "Տպեք «Pass»։", expectedOutput: "Pass", hint: 'if (score >= 75) printf("Pass");', starterCode: '#include <stdio.h>\n\nint main() {\n    int score = 85;\n    return 0;\n}' },
  { id: "task-9", level: "Բարդ", title: "Առաջադրանք 9․ while հաշվիչ", description: "Տպեք «3 2 1 »։", expectedOutput: "3 2 1 ", hint: 'while (n > 0) { printf("%d ", n); n--; }', starterCode: '#include <stdio.h>\n\nint main() {\n    int n = 3;\n    return 0;\n}' },
  { id: "task-10", level: "Բարդ", title: "Առաջադրանք 10․ Զանգված և ցուցիչ", description: "Տպեք «30» *(ptr + 2)-ով։", expectedOutput: "30", hint: 'printf("%d", *(ptr + 2));', starterCode: '#include <stdio.h>\n\nint main() {\n    int arr[3] = {10, 20, 30};\n    int *ptr = arr;\n    return 0;\n}' },
  { id: "task-11", level: "Հեշտ", title: "Առաջադրանք 11․ Երկու թվերի գումարը", description: "Տպեք «Sum = 20»։", expectedOutput: "Sum = 20", hint: 'printf("Sum = %d", a + b);', starterCode: '#include <stdio.h>\n\nint main() {\n    int a = 12, b = 8;\n    return 0;\n}' },
  { id: "task-12", level: "Հեշտ", title: "Առաջադրանք 12․ Նշանի փոփոխում", description: "Տպեք «-7»։", expectedOutput: "-7", hint: 'printf("%d", -x);', starterCode: '#include <stdio.h>\n\nint main() {\n    int x = 7;\n    return 0;\n}' },
  { id: "task-13", level: "Հեշտ", title: "Առաջադրանք 13․ Տարիքի հաշվարկ (2026)", description: "Տպեք «Age: 45»։", expectedOutput: "Age: 45", hint: '2026 - birthYear', starterCode: '#include <stdio.h>\n\nint main() {\n    int birthYear = 1981;\n    return 0;\n}' },
  { id: "task-14", level: "Հեշտ", title: "Առաջադրանք 14․ Ուղղանկյան պարագիծ և մակերես", description: "Տպեք «P = 18, S = 20»։", expectedOutput: "P = 18, S = 20", hint: '2*(a+b), a*b', starterCode: '#include <stdio.h>\n\nint main() {\n    int a = 5, b = 4;\n    return 0;\n}' },
  { id: "task-15", level: "Միջին", title: "Առաջադրանք 15․ Ցելսիուս → Ֆարենհայտ", description: "Տպեք «F = 212.0»։", expectedOutput: "F = 212.0", hint: 'c * 1.8 + 32', starterCode: '#include <stdio.h>\n\nint main() {\n    double c = 100;\n    return 0;\n}' },
  { id: "task-16", level: "Միջին", title: "Առաջադրանք 16․ Բիթային Even / Odd", description: "Տպեք «Even»։", expectedOutput: "Even", hint: '(x & 1) == 0', starterCode: '#include <stdio.h>\n\nint main() {\n    int x = 14;\n    return 0;\n}' },
  { id: "task-17", level: "Միջին", title: "Առաջադրանք 17․ Եռակի օպերատոր (?:)", description: "Տպեք «Min = 9»։", expectedOutput: "Min = 9", hint: '(a < b) ? a : b', starterCode: '#include <stdio.h>\n\nint main() {\n    int a = 15, b = 9;\n    return 0;\n}' },
  { id: "task-18", level: "Միջին", title: "Առաջադրանք 18․ Բիթային տեղաշարժ", description: "Տպեք «32»։", expectedOutput: "32", hint: '1 << 5', starterCode: '#include <stdio.h>\n\nint main() {\n    int n = 5;\n    return 0;\n}' },
  { id: "task-19", level: "Բարդ", title: "Առաջադրանք 19․ Ֆակտորիալ", description: "Տպեք «120»։", expectedOutput: "120", hint: '5!', starterCode: '#include <stdio.h>\n\nint main() {\n    int n = 5, fact = 1;\n    return 0;\n}' },
  { id: "task-20", level: "Բարդ", title: "Առաջադրանք 20․ Քննության ստուգում", description: "Տպեք «Pass»։", expectedOutput: "Pass", hint: 'score >= 65 && score <= 100', starterCode: '#include <stdio.h>\n\nint main() {\n    int score = 83;\n    return 0;\n}' },
  { id: "task-21", level: "Հեշտ", title: "Առաջադրանք 21․ Ամբողջ քանորդ և մնացորդ", description: "Տպեք «quotient = 3, remainder = 1»։", expectedOutput: "quotient = 3, remainder = 1", hint: 'a / b և a % b', starterCode: '#include <stdio.h>\n\nint main() {\n    int a = 13, b = 4;\n    return 0;\n}' },
  { id: "task-22", level: "Հեշտ", title: "Առաջադրանք 22․ Կոտորակային բաժանում", description: "Տպեք «3.25»։", expectedOutput: "3.25", hint: '%.2lf', starterCode: '#include <stdio.h>\n\nint main() {\n    double c = 13.0, d = 4.0;\n    return 0;\n}' },
  { id: "task-23", level: "Միջին", title: "Առաջադրանք 23․ Բարդ վերագրում", description: "Տպեք «a = 7»։", expectedOutput: "a = 7", hint: 'a += b; a -= 10;', starterCode: '#include <stdio.h>\n\nint main() {\n    int a = 13, b = 4;\n    return 0;\n}' },
  { id: "task-24", level: "Միջին", title: "Առաջադրանք 24․ Առաջնահերթություն", description: "Տպեք «2»։", expectedOutput: "2", hint: '10 - 4 * 2', starterCode: '#include <stdio.h>\n\nint main() {\n    int a = 10 - 4 * 2;\n    return 0;\n}' },
  { id: "task-25", level: "Բարդ", title: "Առաջադրանք 25․ *= և %=", description: "Տպեք «a = 1»։", expectedOutput: "a = 1", hint: 'a *= 2; a %= 5;', starterCode: '#include <stdio.h>\n\nint main() {\n    int a = 13;\n    return 0;\n}' },
  { id: "task-26", level: "Հեշտ", title: "Առաջադրանք 26․ Ոչ բացահայտ փոխակերպում", description: "Տպեք «5.000000»։", expectedOutput: "5.000000", hint: 'double x = 5;', starterCode: '#include <stdio.h>\n\nint main() {\n    double x = 5;\n    return 0;\n}' },
  { id: "task-27", level: "Միջին", title: "Առաջադրանք 27․ Բացահայտ բաժանում", description: "Տպեք «6.857143»։", expectedOutput: "6.857143", hint: '(double) a / b', starterCode: '#include <stdio.h>\n\nint main() {\n    int a = 48, b = 7;\n    double result;\n    return 0;\n}' },
  { id: "task-28", level: "Հեշտ", title: "Առաջադրանք 28․ Երկու թվի արտադրյալ", description: "number1 = 2.4, number2 = 1.12 դեպքում տպեք «Product = 2.688000»։", expectedOutput: "Product = 2.688000", hint: 'product = number1 * number2;', starterCode: '#include <stdio.h>\n\nint main() {\n    double number1 = 2.4, number2 = 1.12, product;\n    return 0;\n}' },
  { id: "task-29", level: "Հեշտ", title: "Առաջադրանք 29․ 2 տասնորդական նիշ", description: "number1 = 45.5385 դեպքում տպեք «45.54»։", expectedOutput: "45.54", hint: 'printf("%.2lf", number1);', starterCode: '#include <stdio.h>\n\nint main() {\n    double number1 = 45.5385;\n    return 0;\n}' },
  { id: "task-30", level: "Միջին", title: "Առաջադրանք 30․ ++ և --", description: "n1 = 5, n2 = 4 → ++n1, --n2 → տպեք «n1 = 6, n2 = 3»։", expectedOutput: "n1 = 6, n2 = 3", hint: '++n1; --n2;', starterCode: '#include <stdio.h>\n\nint main() {\n    int n1 = 5, n2 = 4;\n    return 0;\n}' },
  { id: "task-31", level: "Միջին", title: "Առաջադրանք 31․ sizeof()", description: "Տպեք «int: 4, double: 8, char: 1»։", expectedOutput: "int: 4, double: 8, char: 1", hint: 'sizeof(int), sizeof(double), sizeof(char)', starterCode: '#include <stdio.h>\n\nint main() {\n    return 0;\n}' },
  { id: "task-32", level: "Հեշտ", title: "Առաջադրանք 32․ Swap արժեքներ", description: "a = 5, b = 10 արժեքները փոխանակեք temp-ով և տպեք «a = 10, b = 5»։", expectedOutput: "a = 10, b = 5", hint: 'temp = a; a = b; b = temp;', starterCode: '#include <stdio.h>\n\nint main() {\n    int a = 5, b = 10, temp;\n    return 0;\n}' }
];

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

function stripCComments(src) {
  let out = "";
  let i = 0;
  let inString = false;
  let inChar = false;

  while (i < src.length) {
    const ch = src[i];
    const next = src[i + 1];
    if (inString) {
      out += ch;
      if (ch === "\\" && next !== undefined) { out += next; i += 2; continue; }
      if (ch === '"') inString = false;
      i++; continue;
    }
    if (inChar) {
      out += ch;
      if (ch === "\\" && next !== undefined) { out += next; i += 2; continue; }
      if (ch === "'") inChar = false;
      i++; continue;
    }
    if (ch === '"') { inString = true; out += ch; i++; continue; }
    if (ch === "'") { inChar = true; out += ch; i++; continue; }
    if (ch === "/" && next === "/") { while (i < src.length && src[i] !== "\n") i++; continue; }
    if (ch === "/" && next === "*") {
      i += 2;
      while (i < src.length && !(src[i] === "*" && src[i + 1] === "/")) {
        if (src[i] === "\n") out += "\n";
        i++;
      }
      i += 2; continue;
    }
    out += ch; i++;
  }
  return out;
}

let completed = safeLoadJson("c_learn_done");
let practiceDone = safeLoadJson("c_learn_practice_done");
let activeChapterId = 1;
let expandedLessonIdx = 0;
let currentView = "chapters";
let activeStepIdx = 0;
let activeQuizIndex = 0;
let quizSelections = {};
let activeTaskIndex = 0;
let practiceStatus = null;
let playgroundCode = C_PRESETS.basics;
let playgroundOutput = "Սպասում է գործարկմանը…";
let playgroundWarnings = [];

function evalArithmeticExpr(expr, env) {
  let cleaned = String(expr || "").trim();

  const ternaryMatch = cleaned.match(/^\((.+)\)\s*\?\s*(.+)\s*:\s*(.+)$/) || cleaned.match(/^([^?:]+)\s*\?\s*([^:]+)\s*:\s*(.+)$/);
  if (ternaryMatch) {
    const condVal = Number(evalArithmeticExpr(ternaryMatch[1], env));
    return evalArithmeticExpr(condVal ? ternaryMatch[2] : ternaryMatch[3], env);
  }

  cleaned = cleaned.replace(/\(\s*(int|double|float|char|size_t|long\s+int|long\s+double)\s*\)/g, "");
  cleaned = cleaned.replace(/sizeof\s*\(\s*([^)]+?)\s*\)/g, (_, target) => {
    const t = target.trim();
    if (t === "char") return "1";
    if (t === "int" || t === "float") return "4";
    if (t === "double" || t === "long int") return "8";
    if (t === "long double") return "16";
    if (Array.isArray(env.arrays[t])) return String(env.arrays[t].length * 4);
    if (env.types[t] === "long double") return "16";
    if (env.types[t] === "double" || env.types[t] === "long int") return "8";
    if (env.types[t] === "char") return "1";
    return "4";
  });

  cleaned = cleaned.replace(/([a-zA-Z_]\w*)\s*\[\s*([^\]]+)\s*\]/g, (_, name, idxExpr) => {
    const idx = Math.trunc(Number(evalArithmeticExpr(idxExpr, env)));
    const arr = env.arrays[name];
    return Array.isArray(arr) && idx >= 0 && idx < arr.length ? String(arr[idx]) : "0";
  });

  cleaned = cleaned.replace(/\*\s*\(\s*([a-zA-Z_]\w*)\s*\+\s*([^\)]+)\s*\)/g, (_, ptrName, offsetExpr) => {
    const ptr = env.pointers[ptrName];
    const offset = Math.trunc(Number(evalArithmeticExpr(offsetExpr, env)));
    if (!ptr) return "0";
    if (Array.isArray(env.arrays[ptr.target])) return String(env.arrays[ptr.target][ptr.offset + offset] ?? 0);
    return String(env.vars[ptr.target] ?? 0);
  });

  cleaned = cleaned.replace(/\b([a-zA-Z_]\w*)\b/g, (token, name) => {
    if (token === "true") return "1";
    if (token === "false") return "0";
    if (name in env.vars) return String(env.vars[name]);
    return token;
  });

  if (!/^[0-9+\-*/().%\s<>=!&|^~eE-]+$/.test(cleaned)) return cleaned;

  try {
    const jsExpr = cleaned.replace(/([^=!<>])=([^=])/g, "$1===$2");
    const result = Function(`"use strict"; return (${jsExpr});`)();
    return typeof result === "boolean" ? (result ? 1 : 0) : result;
  } catch (_) {
    return 0;
  }
}

function formatPrintf(template, argsStr, env) {
  let text = String(template).replace(/\\n/g, "\n").replace(/\\t/g, "\t").replace(/\\r/g, "");
  const args = [];
  if (argsStr && argsStr.trim()) {
    let cur = "", quote = null, depth = 0;
    for (const ch of argsStr) {
      if (quote) { cur += ch; if (ch === quote) quote = null; }
      else if (ch === '"' || ch === "'") { quote = ch; cur += ch; }
      else if (ch === "(" || ch === "[") { depth++; cur += ch; }
      else if (ch === ")" || ch === "]") { depth--; cur += ch; }
      else if (ch === "," && depth === 0) { args.push(cur.trim()); cur = ""; }
      else cur += ch;
    }
    if (cur.trim()) args.push(cur.trim());
  }

  let argIdx = 0;
  return text.replace(/%(?:\.(\d+))?(z?[duifcsp]|l[df])/g, (match, prec, spec) => {
    const arg = args[argIdx++];
    if (arg === undefined) return match;
    if (spec === "s") {
      const m = arg.match(/^"(.*)"$/);
      return m ? m[1].replace(/\\n/g, "\n") : String(env.strings[arg] ?? arg);
    }
    if (spec === "c") {
      const m = arg.match(/^'(.*)'$/);
      if (m) return m[1];
      const val = evalArithmeticExpr(arg, env);
      return typeof val === "number" ? String.fromCharCode(val) : String(val);
    }
    const val = Number(evalArithmeticExpr(arg, env));
    if (Number.isNaN(val)) return String(arg);
    if (spec === "f" || spec === "lf") return val.toFixed(prec ? Number(prec) : 6);
    return String(Math.trunc(val));
  });
}

function executeCBlock(lines, startIdx, endIdx, env, outputs) {
  let i = startIdx;
  while (i < endIdx) {
    const raw = lines[i].trim();
    if (!raw || raw.startsWith("#")) { i++; continue; }

    const scanfMatch = raw.match(/^scanf\s*\(\s*"([^"]*)"\s*,\s*([\s\S]*?)\s*\)\s*;?$/);
    if (scanfMatch) {
      const targets = scanfMatch[2].split(",").map(t => t.trim().replace(/^&/, ""));
      for (const name of targets) if (name && !(name in env.vars)) env.vars[name] = 25;
      i++; continue;
    }

    const incMatch = raw.match(/^(\+\+|--)?([a-zA-Z_]\w*)(\+\+|--)?;?$/);
    if (incMatch && (incMatch[1] || incMatch[3])) {
      const op = incMatch[1] || incMatch[3];
      const name = incMatch[2];
      env.vars[name] = Number(env.vars[name] ?? 0) + (op === "++" ? 1 : -1);
      i++; continue;
    }

    const arrDecl = raw.match(/^(?:int|double|float|char|long\s+int|long\s+double)\s+([a-zA-Z_]\w*)\s*\[\s*(\d*)\s*\]\s*(?:=\s*\{([^\}]*)\})?\s*;$/);
    if (arrDecl) {
      env.arrays[arrDecl[1]] = arrDecl[3] ? arrDecl[3].split(",").map(v => Number(evalArithmeticExpr(v, env)) || 0) : [];
      env.types[arrDecl[1]] = "int";
      i++; continue;
    }

    const ptrDecl = raw.match(/^(?:int|double|float|char|long\s+int|long\s+double)\s*\*\s*([a-zA-Z_]\w*)\s*(?:=\s*([^;]+))?;$/);
    if (ptrDecl) {
      const rhs = (ptrDecl[2] || "").trim();
      if (rhs.startsWith("&")) env.pointers[ptrDecl[1]] = { target: rhs.slice(1).trim(), offset: 0 };
      else if (rhs in env.arrays) env.pointers[ptrDecl[1]] = { target: rhs, offset: 0 };
      i++; continue;
    }

    const declMatch = raw.match(/^(long\s+double|long\s+int|int|double|float|char|size_t)\s+([^;]+);$/);
    if (declMatch) {
      const type = declMatch[1];
      for (const part of declMatch[2].split(",")) {
        const p = part.trim();
        const eqIdx = p.indexOf("=");
        if (eqIdx === -1) { env.vars[p] = 0; env.types[p] = type; }
        else {
          const name = p.slice(0, eqIdx).trim();
          const rhs = p.slice(eqIdx + 1).trim().replace(/([0-9.])[fF]\b/g, "$1");
          if (type === "char" && /^'(.*)'$/.test(rhs)) env.vars[name] = rhs.slice(1, -1).charCodeAt(0) || 0;
          else {
            const val = Number(evalArithmeticExpr(rhs, env)) || 0;
            env.vars[name] = (type === "int" || type === "long int") ? Math.trunc(val) : val;
          }
          env.types[name] = type;
        }
      }
      i++; continue;
    }

    const compMatch = raw.match(/^([a-zA-Z_]\w*)\s*(\+=|-=|\*=|\/=|=)\s*([^;]+);$/);
    if (compMatch) {
      const name = compMatch[1];
      const cur = Number(env.vars[name] ?? 0);
      const val = Number(evalArithmeticExpr(compMatch[3], env)) || 0;
      const isInt = env.types[name] === "int" || env.types[name] === "long int";
      if (compMatch[2] === "=") env.vars[name] = isInt ? Math.trunc(val) : val;
      if (compMatch[2] === "+=") env.vars[name] = cur + val;
      if (compMatch[2] === "-=") env.vars[name] = cur - val;
      if (compMatch[2] === "*=") env.vars[name] = cur * val;
      if (compMatch[2] === "/=") env.vars[name] = val !== 0 ? (isInt ? Math.trunc(cur / val) : cur / val) : 0;
      i++; continue;
    }

    const printfMatch = raw.match(/printf\s*\(\s*"([^"]*)"(?:\s*,\s*([\s\S]*?))?\s*\)\s*;?$/);
    if (printfMatch) {
      outputs.push(formatPrintf(printfMatch[1], printfMatch[2] || "", env));
      i++; continue;
    }

    i++;
  }
}

function simulateCProgram(code) {
  const src = String(code || "");
  const warnings = [];
  if (!/\bmain\s*\(/.test(src)) warnings.push("Զգուշացում․ main() ֆունկցիա չի հայտնաբերվել։");
  const cleanSrc = stripCComments(src);
  const env = { vars: {}, types: {}, arrays: {}, pointers: {}, strings: {} };
  const outputs = [];
  const lines = cleanSrc.split(/\r?\n/);
  executeCBlock(lines, 0, lines.length, env, outputs);
  return { output: outputs.length ? outputs.join("") : "Կոդում printf() կանչ չի հայտնաբերվել։", warnings };
}

function simulateCOutput(code) {
  return simulateCProgram(code).output;
}

function renderPlayground() {
  setChromeMode(false);
  currentView = "code";
  setActiveNav("code");
  const container = document.getElementById("view-container");
  if (!container) return;

  container.innerHTML = `
    <div class="section-sub">C լեզվի խմբագրիչ (v11)</div>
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
      <button class="secondary-btn" type="button" id="clear-c-btn">Մաքրել ելքը</button>
    </div>
    <div class="output-panel">
      <div class="output-panel-header"><span>ԵԼՔ (STDOUT)</span><span>Պատրաստ է</span></div>
      ${playgroundWarnings.length ? `<div class="status-banner warn" style="margin-bottom:10px;">${escapeHtml(playgroundWarnings.join(" "))}</div>` : ""}
      <pre id="c-output">${escapeHtml(playgroundOutput)}</pre>
    </div>
  `;

  const editor = document.getElementById("c-editor");
  editor?.addEventListener("input", () => { playgroundCode = editor.value; });
  document.getElementById("run-c-btn")?.addEventListener("click", () => {
    playgroundCode = editor ? editor.value : playgroundCode;
    const res = simulateCProgram(playgroundCode);
    playgroundOutput = res.output;
    playgroundWarnings = res.warnings;
    renderPlayground();
  });
  document.getElementById("clear-c-btn")?.addEventListener("click", () => {
    playgroundOutput = "Սպասում է գործարկմանը…";
    playgroundWarnings = [];
    renderPlayground();
  });
  document.getElementById("c-presets")?.addEventListener("click", e => {
    const btn = e.target.closest(".preset-btn");
    const key = btn?.dataset.preset;
    if (key && C_PRESETS[key]) {
      playgroundCode = C_PRESETS[key];
      playgroundWarnings = [];
      playgroundOutput = "Սպասում է գործարկմանը…";
      renderPlayground();
    }
  });
  updateTotalProgress();
}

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
      editor.focus();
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
  setChromeMode(false); currentView = "chapters"; setActiveNav("chapters");
  const container = document.getElementById("view-container");
  if (!container) return;
  container.innerHTML = `
    <div class="section-sub">Բոլոր գլուխները</div>
    <h1 class="section-title">C հիմունքներ</h1>
    ${course.map(ch => `<div class="chapter-card ${ch.id === activeChapterId ? "active" : ""}" data-chapter-id="${ch.id}"><div class="chapter-title">#${ch.id} ${ch.title}</div><div class="ring" style="--pct: ${getChapterPercent(ch)}%"><span>${getChapterPercent(ch)}%</span></div></div>`).join("")}
  `;
  container.querySelectorAll(".chapter-card").forEach(card => card.addEventListener("click", () => {
    activeChapterId = Number(card.dataset.chapterId); expandedLessonIdx = 0; renderLessons();
  }));
  updateTotalProgress();
}

function renderLessons() {
  setChromeMode(false); currentView = "lessons"; setActiveNav("lessons");
  const ch = course.find(c => c.id === activeChapterId) || course[0];
  const container = document.getElementById("view-container");
  if (!container || !ch) return;
  container.innerHTML = `
    <div class="top-bar-actions"><button class="back-btn" type="button" id="back-to-chapters-btn">← Գլուխներ</button><span class="section-sub">${getChapterPercent(ch)}% ավարտված</span></div>
    <div class="section-sub">Գլուխ ${ch.id}․</div><h1 class="section-title">${ch.title}</h1>
    <div class="timeline-card">${ch.lessons.map((lesson, i) => {
      const key = `${ch.id}-${i}`; const isDone = !!completed[key]; const isExpanded = i === expandedLessonIdx;
      return `<div class="lesson-item" data-lesson-idx="${i}"><div class="check-circle ${isDone ? "done" : ""}" data-toggle-key="${key}">${isDone ? "✓" : ""}</div><div class="lesson-body"><div class="lesson-name">${lesson.title}</div>${isExpanded ? `<button class="lesson-cta" type="button" data-open-lesson="${i}">${lesson.type === "quiz_pack" ? "Սկսել թեստը" : "Բացել դասը"}</button>` : ""}</div></div>`;
    }).join("")}</div>
  `;
  document.getElementById("back-to-chapters-btn")?.addEventListener("click", renderChapters);
  container.querySelectorAll(".lesson-item").forEach(item => item.addEventListener("click", () => { expandedLessonIdx = Number(item.dataset.lessonIdx); renderLessons(); }));
  container.querySelectorAll("[data-toggle-key]").forEach(circle => circle.addEventListener("click", e => {
    e.stopPropagation(); completed[circle.dataset.toggleKey] = !completed[circle.dataset.toggleKey]; safeSaveJson("c_learn_done", completed); renderLessons();
  }));
  container.querySelectorAll("[data-open-lesson]").forEach(btn => btn.addEventListener("click", e => { e.stopPropagation(); activeQuizIndex = 0; openLessonReader(ch.id, Number(btn.dataset.openLesson), 0); }));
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
    if (isCorrect) {
      feedbackHtml = `<div class="feedback-box"><strong>Ճիշտ է․</strong> ${escapeHtml(q.correctExplanation)}</div>`;
    } else {
      const optExp = q.optionExplanations?.[selected] || "Տարբերակը սխալ է։";
      feedbackHtml = `<div class="feedback-box error"><strong>Սխալ պատասխան․</strong> ${escapeHtml(optExp)}</div>`;
    }
  }

  container.innerHTML = `
    <div class="top-bar-actions">
      <button class="back-btn" type="button" id="quiz-back-btn">← Գլուխ ${ch.id}</button>
      <span class="section-sub">Հարց ${qIdx + 1} / ${lesson.questions.length} • Ճիշտ՝ ${solvedCount}</span>
    </div>
    <h1 class="section-title">${lesson.title}</h1>
    <div class="quiz-stepper">
      ${lesson.questions.map((item, i) => {
        const isSolved = quizSelections[i] === item.answerIndex;
        return `<button class="quiz-pill ${i === qIdx ? "active" : ""} ${isSolved ? "solved" : ""}" type="button" data-q-pill="${i}">${i + 1}</button>`;
      }).join("")}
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
  container.querySelectorAll("[data-q-pill]").forEach(btn => {
    btn.addEventListener("click", () => {
      activeQuizIndex = Number(btn.dataset.qPill);
      renderQuizPack(ch, lessonIdx, lesson);
    });
  });
  container.querySelectorAll(".quiz-option").forEach(btn => {
    btn.addEventListener("click", () => {
      quizSelections[qIdx] = Number(btn.dataset.optIdx);
      const allCorrect = lesson.questions.every((item, i) => quizSelections[i] === item.answerIndex);
      if (allCorrect) {
        completed[`${ch.id}-${lessonIdx}`] = true;
        safeSaveJson("c_learn_done", completed);
        updateTotalProgress();
      }
      renderQuizPack(ch, lessonIdx, lesson);
    });
  });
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
  document.getElementById("quiz-finish-btn")?.addEventListener("click", () => {
    renderLessons();
  });
}

function openLessonReader(chapterId, lessonIdx, stepIdx = 0) {
  currentView = "reader"; activeChapterId = chapterId; expandedLessonIdx = lessonIdx; activeStepIdx = stepIdx;
  const ch = course.find(c => c.id === chapterId) || course[0];
  const lesson = ch.lessons[lessonIdx] || ch.lessons[0];
  const container = document.getElementById("view-container");
  if (!container || !lesson) return;
  if (lesson.type === "steps") {
    setChromeMode(true);
    const step = lesson.steps[stepIdx] || lesson.steps[0];
    const isLast = stepIdx === lesson.steps.length - 1;
    container.innerHTML = `<div class="step-reader"><div class="step-progress-bar">${lesson.steps.map((_, i) => `<div class="step-segment ${i <= stepIdx ? "filled" : ""}"></div>`).join("")}</div><div class="step-content"><h1 class="step-title">${step.title}</h1>${step.html}</div><div class="step-footer"><div class="footer-icons"><button class="icon-btn" type="button" id="reader-close-btn">✕</button><button class="icon-btn" type="button" id="reader-prev-btn" ${stepIdx === 0 ? 'disabled style="opacity:0.35;"' : ""}>←</button></div><button class="next-btn ${isLast ? "finish" : ""}" type="button" id="reader-next-btn">${isLast ? "Ավարտել" : "Հաջորդը"}</button></div></div>`;
    bindInlineEditors();
    document.getElementById("reader-close-btn")?.addEventListener("click", renderLessons);
    document.getElementById("reader-prev-btn")?.addEventListener("click", () => { if (activeStepIdx > 0) openLessonReader(chapterId, lessonIdx, activeStepIdx - 1); });
    document.getElementById("reader-next-btn")?.addEventListener("click", () => {
      if (isLast) { completed[`${chapterId}-${lessonIdx}`] = true; safeSaveJson("c_learn_done", completed); renderLessons(); }
      else openLessonReader(chapterId, lessonIdx, activeStepIdx + 1);
    });
    return;
  }
  setChromeMode(false);
  if (lesson.type === "quiz_pack") {
    renderQuizPack(ch, lessonIdx, lesson);
    return;
  }
  container.innerHTML = `<div class="top-bar-actions"><button class="back-btn" type="button" id="lesson-back-btn">← Գլուխ ${ch.id}</button><button class="secondary-btn" type="button" id="open-in-editor-btn">Փորձել խմբագրիչում</button></div><h1 class="section-title">${lesson.title}</h1><div class="lesson-card"><p class="lesson-text">${lesson.body}</p><div class="code-box">${escapeHtml(lesson.code)}</div><button class="primary-btn" type="button" id="mark-done-btn">Նշել որպես ավարտված</button></div>`;
  document.getElementById("lesson-back-btn")?.addEventListener("click", renderLessons);
  document.getElementById("open-in-editor-btn")?.addEventListener("click", () => { playgroundCode = lesson.code; playgroundWarnings = []; playgroundOutput = "Սպասում է գործարկմանը…"; renderPlayground(); });
  document.getElementById("mark-done-btn")?.addEventListener("click", () => { completed[`${chapterId}-${lessonIdx}`] = true; safeSaveJson("c_learn_done", completed); updateTotalProgress(); renderLessons(); });
}

function getCurrentPracticeIndex() {
  const firstUnsolved = practiceTasks.findIndex(t => !practiceDone[t.id]);
  return firstUnsolved !== -1 ? firstUnsolved : practiceTasks.length - 1;
}

function renderPractice(customCode = null) {
  setChromeMode(false); currentView = "practice"; setActiveNav("practice");
  const idx = practiceStatus && !practiceStatus.ok ? activeTaskIndex : getCurrentPracticeIndex();
  activeTaskIndex = idx;
  const task = practiceTasks[idx];
  const doneCount = practiceTasks.filter(t => practiceDone[t.id]).length;
  const isSolved = !!practiceDone[task.id];
  const hasNext = idx + 1 < practiceTasks.length;
  const codeValue = customCode !== null ? customCode : task.starterCode;
  const container = document.getElementById("view-container");
  if (!container || !task) return;

  container.innerHTML = `
    <div class="section-sub">Առաջադրանք ${idx + 1} / ${practiceTasks.length} • Լուծված է ${doneCount}-ը</div>
    <h1 class="section-title">Գործնական աշխատանք</h1>
    <div class="task-stepper">${practiceTasks.map((t, i) => `<div class="task-step-pill ${practiceDone[t.id] ? "done" : i === idx ? "current" : ""}"></div>`).join("")}</div>
    <div class="lesson-card ${isSolved ? "completed-task" : ""}">
      <div class="task-header"><div class="chapter-title">${task.title}</div><span class="task-badge ${isSolved ? "done" : ""}">${isSolved ? "✓ Լուծված" : task.level}</span></div>
      <p class="lesson-text" style="margin-top:6px;">${task.description}</p>
      <textarea id="practice-editor" class="code-editor">${escapeHtml(codeValue)}</textarea>
      <div class="task-actions">
        <button class="primary-btn" type="button" id="practice-check-btn">▶ Գործարկել և ստուգել</button>
        <button class="secondary-btn" type="button" id="practice-hint-btn">Հուշում</button>
        <button class="secondary-btn" type="button" id="practice-reset-btn">Վերականգնել</button>
      </div>
      ${practiceStatus ? `<div class="status-banner ${practiceStatus.ok ? "ok" : "warn"}">${escapeHtml(practiceStatus.message)}</div><div class="code-box" style="margin-top:10px;margin-bottom:0;">${escapeHtml(practiceStatus.output)}</div>${practiceStatus.ok && hasNext ? `<button class="next-task-btn" type="button" id="practice-next-btn">Հաջորդ առաջադրանքը →</button>` : ""}` : ""}
    </div>
  `;

  document.getElementById("practice-check-btn")?.addEventListener("click", () => {
    const editor = document.getElementById("practice-editor");
    if (!editor) return;
    const actual = simulateCOutput(editor.value);
    if (actual === task.expectedOutput) { practiceDone[task.id] = true; safeSaveJson("c_learn_practice_done", practiceDone); practiceStatus = { ok: true, output: actual, message: "Գերազանց է։ Առաջադրանքը ճիշտ է կատարվել։" }; }
    else practiceStatus = { ok: false, output: actual, message: `Ելքը չի համընկնում։ Ակնկալվում էր՝ «${task.expectedOutput}»։` };
    renderPractice(editor.value);
  });
  document.getElementById("practice-hint-btn")?.addEventListener("click", () => {
    const editor = document.getElementById("practice-editor");
    practiceStatus = { ok: false, output: editor ? simulateCOutput(editor.value) : "", message: `Հուշում․ ${task.hint}` };
    renderPractice(editor ? editor.value : task.starterCode);
  });
  document.getElementById("practice-reset-btn")?.addEventListener("click", () => { practiceStatus = null; renderPractice(task.starterCode); });
  document.getElementById("practice-next-btn")?.addEventListener("click", () => { practiceStatus = null; if (activeTaskIndex + 1 < practiceTasks.length) activeTaskIndex += 1; renderPractice(); });
  updateTotalProgress();
}

function setActiveNav(view) {
  document.querySelectorAll(".nav-btn").forEach(btn => btn.classList.toggle("active", btn.dataset.view === view));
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
