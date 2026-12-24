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
              <p class="step-text">Ներկառուցված խմբագրիչը թույլ է տալիս փոփոխել օրինակները և անմիջապես տեսնել ելքը հենց բրաուզերում։</p>
            `
          },
          {
            title: "«Բարև, աշխարհ» ծրագիրը",
            html: `
              <p class="step-text">Առաջին C ծրագիրը էկրանին տպում է <code>"Hello, World!"</code> տեքստը։</p>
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
          },
          {
            title: "Ինչպես է աշխատում ծրագիրը",
            html: `
              <h2 class="step-subtitle">1. main() ֆունկցիան</h2>
              <p class="step-text">Սովորական փակագծերով <code>()</code> նշված <code>main()</code> ֆունկցիայից է սկսվում ծրագրի կատարումը։</p>
              <h2 class="step-subtitle">2. printf() ֆունկցիան</h2>
              <p class="step-text">Տպում է չակերտների միջի տեքստը՝ <code>#include &lt;stdio.h&gt;</code> վերնագրի ֆայլի միջոցով։</p>
              <h2 class="step-subtitle">3. return 0;</h2>
              <p class="step-text">Ավարտում է <code>main()</code> ֆունկցիան և հայտնում, որ ծրագիրը հաջողությամբ է ավարտվել։</p>
            `
          },
          {
            title: "Հիմնական կառուցվածքը",
            html: `
              <p class="step-text">Յուրաքանչյուր C ծրագիր ունի հետևյալ հիմնական կմախքը՝</p>
              <div class="light-code-card"><pre>#include &lt;stdio.h&gt;

int main() {
    // Գրեք ձեր հրամանները ձևավոր փակագծերի ({}) ներսում։
    return 0;
}</pre></div>
              <p class="step-text">Ուշադրություն դարձրեք փակագծերին՝ <code>()</code> սովորական, <code>[]</code> ուղիղ, <code>{}</code> ձևավոր։</p>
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
              <p class="step-text"><strong>Հաստատուն արժեքները</strong> (ուղղակի արժեքները) ֆիքսված տվյալներ են՝ <code>5</code>, <code>-12.5</code>, <code>'c'</code>։</p>
              <p class="step-text"><strong>Փոփոխականները</strong> թույլ են տալիս պահպանել այդ արժեքները՝ հետագայում օգտագործելու համար։</p>
            `
          },
          {
            title: "Հաստատուն արժեքների տիպերը",
            html: `
              <ul class="step-list">
                <li><strong>Ամբողջ թվեր</strong> — <code>4</code>, <code>-6</code>, <code>0</code>, <code>136</code>։</li>
                <li><strong>Կոտորակային թվեր</strong> — <code>4.5</code>, <code>-5.76</code>, <code>2.0</code>։</li>
                <li><strong>Սիմվոլային արժեքներ</strong> — <code>'a'</code>, <code>'}'</code> (ձևավոր փակագիծ), <code>'F'</code>, <code>'+'</code>։</li>
              </ul>
            `
          },
          {
            title: "Փոփոխականներ և վերագրում",
            html: `
              <div class="light-code-card"><pre>int age = 18;
double salary = 4567.9;
age = 25;</pre></div>
              <p class="step-text">Հրամանի վերջում կետ-ստորակետը (<code>;</code>) պարտադիր է։</p>
            `
          },
          {
            title: "Փոփոխականների տպում",
            html: `
              <div class="light-code-card">
                <pre id="pre-vars">#include &lt;stdio.h&gt;

int main() {
    int age = 18;
    printf("age (before): %d\\n", age);
    age = 25;
    printf("age (after): %d", age);
    return 0;
}</pre>
                <textarea id="editor-vars" class="inline-editor" style="display:none;">#include &lt;stdio.h&gt;

int main() {
    int age = 18;
    printf("age (before): %d\\n", age);
    age = 25;
    printf("age (after): %d", age);
    return 0;
}</textarea>
                <div class="try-row">
                  <button class="try-btn" type="button" data-inline-try="vars">Փորձիր ինքդ</button>
                  <button class="try-btn run" type="button" data-inline-run="vars" style="display:none;">▶ Գործարկել</button>
                </div>
              </div>
              <div class="output-box" id="output-vars">age (before): 18
age (after): 25</div>
            `
          },
          {
            title: "Մի քանի փոփոխական և անվանման կանոններ",
            html: `
              <div class="light-code-card"><pre>int number1, number2;
double tax, salary = 4567.9;</pre></div>
              <ul class="step-list">
                <li>Անունը կարող է պարունակել տառեր, թվանշաններ և <code>_</code>։</li>
                <li>Առաջին նիշը պետք է լինի տառ կամ <code>_</code>։</li>
                <li>Բանալի բառերը (<code>int</code>, <code>double</code>, <code>if</code>) չեն կարող օգտագործվել որպես անուն։</li>
              </ul>
            `
          }
        ]
      },
      {
        title: "Տվյալների տիպեր",
        type: "steps",
        steps: [
          {
            title: "Ներածություն",
            html: `
              <p class="step-text">Նախորդ դասում մենք սովորեցինք ստեղծել փոփոխականներ։ Օրինակ՝</p>
              <div class="light-code-card"><pre>int age;</pre></div>
              <p class="step-text">Այստեղ մենք օգտագործել ենք <code>int</code> բանալի բառը՝ <code>age</code> անունով փոփոխական հայտարարելու համար։ Սա նշանակում է, որ <code>age</code> փոփոխականի տվյալների տիպը <code>int</code> է։</p>
              <p class="step-text">Տվյալների տիպերը որոշում են փոփոխականներին կապակցված տվյալների <strong>տիպը</strong> և <strong>չափը</strong>։ <code>int</code> տիպը՝</p>
              <ul class="step-list">
                <li>կարող է պահել միայն ամբողջ թվեր,</li>
                <li>չափը սովորաբար 4 բայթ է։</li>
              </ul>
              <p class="step-text">Հաջորդ քայլերում մանրամասն կծանոթանանք <code>int</code>-ին և մյուս տվյալների տիպերին։</p>
            `
          },
          {
            title: "Տվյալների տիպ՝ int",
            html: `
              <ul class="step-list">
                <li><code>int</code> փոփոխականները կարող են պահել միայն ամբողջ թվեր։</li>
                <li><code>int</code> փոփոխականի չափը սովորաբար 4 բայթ է (32 բիթ)։</li>
                <li>Սա նշանակում է, որ այն կարող է ընդունել <code>2^32</code> տարբեր ամբողջ արժեքներ՝ <code>-2147483648</code>-ից մինչև <code>2147483647</code>։</li>
              </ul>
              <h2 class="step-subtitle">Օրինակ</h2>
              <div class="light-code-card"><pre>int age, user_id = 45;</pre></div>
              <p class="step-text">Այստեղ <code>age</code>-ը և <code>user_id</code>-ն <code>int</code> տիպի փոփոխականներ են, իսկ <code>user_id</code> փոփոխականին վերագրված է <code>45</code> արժեքը։</p>
            `
          },
          {
            title: "Տվյալների տիպեր՝ float և double",
            html: `
              <ul class="step-list">
                <li>Ե՛վ <code>float</code>, և՛ <code>double</code> փոփոխականները կարող են պահել լողացող ստորակետով թվեր (տասնորդական թվեր)։</li>
                <li><code>double</code> փոփոխականի չափը 8 բայթ է, իսկ <code>float</code> փոփոխականինը՝ 4 բայթ։</li>
                <li>Սա նշանակում է, որ <code>double</code> փոփոխականները կարող են պահել թվեր ավելի բարձր ճշգրտությամբ։</li>
              </ul>
              <h2 class="step-subtitle">Օրինակ</h2>
              <div class="light-code-card"><pre>double number1 = 45.67;
float number2 = 45.67f;</pre></div>
              <p class="step-text">Այստեղ <code>number1</code> և <code>number2</code> փոփոխականներն ունեն նույն <code>45.67</code> արժեքը։ Սակայն նշելու համար, որ <code>45.67</code>-ը <code>float</code> արժեք է, վերջում պետք է գրել <code>f</code> կամ <code>F</code>՝ ինչպես <code>45.67f</code>։</p>
              <p class="step-text"><strong>Նշում․</strong> Եթե հատուկ պահանջ չկա, տասնորդական թվեր ստեղծելու համար միշտ օգտագործեք <code>double</code>։</p>
            `
          },
          {
            title: "Էքսպոնենցիալ թվեր",
            html: `
              <p class="step-text"><code>double</code> տվյալների տիպը կարող է օգտագործվել նաև էքսպոնենցիալ թվեր պահելու համար։ Օրինակ՝</p>
              <div class="light-code-card"><pre>double factor = 22.44e6;</pre></div>
              <p class="step-text">Այստեղ <code>22.44e6</code>-ը համարժեք է <code>22.44 * 10^6</code> արտահայտությանը։</p>
            `
          },
          {
            title: "Տվյալների տիպ՝ char",
            html: `
              <ul class="step-list">
                <li><code>char</code> տիպի փոփոխականները օգտագործվում են սիմվոլների համար։</li>
                <li>Դրա չափը 1 բայթ է։</li>
              </ul>
              <h2 class="step-subtitle">Օրինակ</h2>
              <div class="light-code-card"><pre>char letter = 'g';</pre></div>
              <p class="step-text"><strong>Նշում․</strong> Մեկ սիմվոլ ներկայացնելու համար այն դնում ենք միակի չակերտների մեջ։ Օրինակ՝ <code>'('</code> (սովորական փակագիծ), <code>'h'</code>, <code>'8'</code> և այլն։</p>
            `
          },
          {
            title: "long բանալի բառը",
            html: `
              <p class="step-text">Եթե անհրաժեշտ է պահել մեծ թվեր, կարող ենք օգտագործել <code>long</code> բանալի բառը <code>int</code>-ից և <code>float</code>-ից առաջ։ Օրինակ՝</p>
              <div class="light-code-card"><pre>long int number1 = 3147483647;
long double number2;</pre></div>
              <ul class="step-list">
                <li><code>int</code>-ի չափը սովորաբար 4 բայթ է, սակայն <code>long int</code>-ի չափը սովորաբար 8 բայթ է։</li>
                <li><code>double</code>-ի չափը 8 բայթ է, սակայն <code>long double</code>-ի չափը առնվազն 10 բայթ է։</li>
              </ul>
            `
          },
          {
            title: "Ամփոփում․ Տվյալների տիպեր",
            html: `
              <p class="step-text">Ահա այս գլխում սովորած բոլոր տվյալների տիպերի ամփոփումը՝</p>
              <table class="summary-table">
                <thead>
                  <tr>
                    <th>Տիպ</th>
                    <th>Օգտագործվում է</th>
                    <th>Չափ</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td><code>int</code></td><td>ամբողջ թվեր</td><td>սովորաբար 4 բայթ</td></tr>
                  <tr><td><code>double</code></td><td>իրական թվեր</td><td>8 բայթ</td></tr>
                  <tr><td><code>float</code></td><td>իրական թվեր</td><td>4 բայթ</td></tr>
                  <tr><td><code>char</code></td><td>սիմվոլներ</td><td>1 բայթ</td></tr>
                  <tr><td><code>long int</code></td><td>ամբողջ թվեր</td><td>սովորաբար 8 բայթ</td></tr>
                  <tr><td><code>long double</code></td><td>իրական թվեր</td><td>առնվազն 10 բայթ</td></tr>
                </tbody>
              </table>
              <p class="step-text">Այժմ, երբ գիտենք արժեքների և փոփոխականների մասին, հաջորդ գլխում կսովորենք տպել դրանք։</p>
            `
          }
        ]
      },
      {
        title: "Մուտք և ելք",
        type: "steps",
        steps: [
          {
            title: "C մուտք և ելք",
            html: `
              <p class="step-text">Ծրագրավորման մեջ տարածված խնդիր է օգտագործողից մուտք ստանալը և էկրանին ելք տպելը։</p>
              <p class="step-text">Այս դասում կծանոթանանք այս երկու ֆունկցիաներին՝</p>
              <ul class="step-list">
                <li><code>printf()</code> — էկրանին ելք տպելու համար,</li>
                <li><code>scanf()</code> — օգտագործողից մուտք ստանալու համար։</li>
              </ul>
              <p class="step-text">Սկսենք <code>printf()</code> ֆունկցիայից։</p>
            `
          },
          {
            title: "printf() ֆունկցիան",
            html: `
              <p class="step-text">C լեզվում <code>printf()</code> ֆունկցիան ելքը ուղարկում է էկրանին։ Օրինակ՝</p>
              <div class="light-code-card"><pre>#include &lt;stdio.h&gt;

int main() {
    printf("I love C programming");
    return 0;
}</pre></div>
              <div class="output-box">I love C programming</div>
              <p class="step-text">Ինչպես քննարկել ենք նախորդ դասում, C ծրագիրը սկսվում է <code>main()</code> ֆունկցիայից։ <code>printf("I love C programming");</code> հրամանը տպում է չակերտների ներսի պարունակությունը։</p>
              <p class="step-text">Հաջորդ քայլում կսովորենք տպել նոր տող (Enter) C ծրագրավորման մեջ։</p>
            `
          },
          {
            title: "Նոր տողի տպում (\\n)",
            html: `
              <p class="step-text">C ծրագրավորման մեջ նոր տող տպելու համար օգտագործում ենք <code>\\n</code>։ Օրինակ՝</p>
              <div class="light-code-card">
                <pre id="pre-io-newline">#include &lt;stdio.h&gt;

int main() {
    printf("First line\\n");
    printf("Second line\\nThird line");
    return 0;
}</pre>
                <textarea id="editor-io-newline" class="inline-editor" style="display:none;">#include &lt;stdio.h&gt;

int main() {
    printf("First line\\n");
    printf("Second line\\nThird line");
    return 0;
}</textarea>
                <div class="try-row">
                  <button class="try-btn" type="button" data-inline-try="io-newline">Փորձիր ինքդ</button>
                  <button class="try-btn run" type="button" data-inline-run="io-newline" style="display:none;">▶ Գործարկել</button>
                </div>
              </div>
              <div class="output-box" id="output-io-newline">First line
Second line
Third line</div>
              <p class="step-text">Երբ C կոմպիլյատորը հանդիպում է <code>\\n</code>-ին, անցնում է նոր տողի։ Այդ պատճառով <code>Second line</code>-ը և <code>Third line</code>-ը տպվում են նոր տողերում։</p>
            `
          },
          {
            title: "Փոփոխականների տպում",
            html: `
              <h2 class="step-subtitle">Օրինակ․ int փոփոխականի տպում</h2>
              <div class="light-code-card">
                <pre id="pre-io-int">#include &lt;stdio.h&gt;

int main() {
    int number = 25;
    printf("Number is %d", number);
    return 0;
}</pre>
                <textarea id="editor-io-int" class="inline-editor" style="display:none;">#include &lt;stdio.h&gt;

int main() {
    int number = 25;
    printf("Number is %d", number);
    return 0;
}</textarea>
                <div class="try-row">
                  <button class="try-btn" type="button" data-inline-try="io-int">Փորձիր ինքդ</button>
                  <button class="try-btn run" type="button" data-inline-run="io-int" style="display:none;">▶ Գործարկել</button>
                </div>
              </div>
              <div class="output-box" id="output-io-int">Number is 25</div>
              <p class="step-text">Այստեղ <code>printf()</code>-ը ցուցադրում է <code>"Number is %d"</code>-ը, սակայն <code>%d</code>-ն փոխարինվում է <code>number</code> փոփոխականի արժեքով։</p>
            `
          },
          {
            title: "int փոփոխականի տպման աշխատանքը",
            html: `
              <p class="step-text">Նախորդ էջում մենք օգտագործեցինք <code>%d</code>՝ <code>int</code> փոփոխական տպելու համար։</p>
              <div class="light-code-card"><pre>printf("Number is %d", number);</pre></div>
              <p class="step-text">Այս <code>%d</code>-ն անվանում ենք ձևաչափի նշիչ (format specifier)։ Այն օգտագործվում է <code>int</code> փոփոխականներ տպելու համար։</p>
              <p class="step-text"><strong>Նշում․</strong> <code>%d</code> ձևաչափի նշիչը կարող է օգտագործվել միայն <code>int</code> փոփոխականներ տպելու համար։ <code>float</code> և <code>double</code> փոփոխականներ տպելու համար օգտագործում ենք համապատասխանաբար <code>%f</code> և <code>%lf</code>։</p>
            `
          },
          {
            title: "double և float փոփոխականների տպում",
            html: `
              <div class="light-code-card">
                <pre id="pre-io-double">#include &lt;stdio.h&gt;

int main() {
    double number1 = 25.34;
    float number2 = 45.0f;

    printf("number1: %lf", number1);
    printf("\\n");
    printf("number2: %f", number2);

    return 0;
}</pre>
                <textarea id="editor-io-double" class="inline-editor" style="display:none;">#include &lt;stdio.h&gt;

int main() {
    double number1 = 25.34;
    float number2 = 45.0f;

    printf("number1: %lf", number1);
    printf("\\n");
    printf("number2: %f", number2);

    return 0;
}</textarea>
                <div class="try-row">
                  <button class="try-btn" type="button" data-inline-try="io-double">Փորձիր ինքդ</button>
                  <button class="try-btn run" type="button" data-inline-run="io-double" style="display:none;">▶ Գործարկել</button>
                </div>
              </div>
              <div class="output-box" id="output-io-double">number1: 25.340000
number2: 45.000000</div>
              <ul class="step-list">
                <li><code>%lf</code> — <code>number1</code> (<code>double</code>) փոփոխականը տպելու համար։</li>
                <li><code>%f</code> — <code>number2</code> (<code>float</code>) փոփոխականը տպելու համար։</li>
              </ul>
              <p class="step-text"><strong>Նշում․</strong> Օգտագործել ենք <code>printf("\\n");</code>, որպեսզի <code>number2</code>-ը տպվի նոր տողում։</p>
            `
          },
          {
            title: "char փոփոխականների տպում",
            html: `
              <p class="step-text"><code>char</code> տվյալների տիպի փոփոխական տպելու համար օգտագործում ենք <code>%c</code> ձևաչափի նշիչը։</p>
              <div class="light-code-card">
                <pre id="pre-io-char">#include &lt;stdio.h&gt;

int main() {
    char c = 'h';
    printf("character: %c", c);
    return 0;
}</pre>
                <textarea id="editor-io-char" class="inline-editor" style="display:none;">#include &lt;stdio.h&gt;

int main() {
    char c = 'h';
    printf("character: %c", c);
    return 0;
}</textarea>
                <div class="try-row">
                  <button class="try-btn" type="button" data-inline-try="io-char">Փորձիր ինքդ</button>
                  <button class="try-btn run" type="button" data-inline-run="io-char" style="display:none;">▶ Գործարկել</button>
                </div>
              </div>
              <div class="output-box" id="output-io-char">character: h</div>
            `
          },
          {
            title: "Մի քանի փոփոխականների տպում",
            html: `
              <p class="step-text">Կարող ենք նաև տպել մի քանի փոփոխական միաժամանակ՝ մեկ <code>printf()</code> հրամանով։</p>
              <div class="light-code-card">
                <pre id="pre-io-multi">#include &lt;stdio.h&gt;

int main() {
    double salary = 950.5;
    int age = 25;

    printf("age: %d, salary: %lf", age, salary);
    return 0;
}</pre>
                <textarea id="editor-io-multi" class="inline-editor" style="display:none;">#include &lt;stdio.h&gt;

int main() {
    double salary = 950.5;
    int age = 25;

    printf("age: %d, salary: %lf", age, salary);
    return 0;
}</textarea>
                <div class="try-row">
                  <button class="try-btn" type="button" data-inline-try="io-multi">Փորձիր ինքդ</button>
                  <button class="try-btn run" type="button" data-inline-run="io-multi" style="display:none;">▶ Գործարկել</button>
                </div>
              </div>
              <div class="output-box" id="output-io-multi">age: 25, salary: 950.500000</div>
              <p class="step-text">Առաջին ձևաչափի նշիչը (<code>%d</code>) տպում է <code>age</code>-ը, իսկ երկրորդը (<code>%lf</code>)՝ <code>salary</code>-ն։ Հաջորդ քայլում կսովորենք մուտք ստանալ օգտագործողից։</p>
            `
          },
          {
            title: "Մուտք ստանալ օգտագործողից",
            html: `
              <p class="step-text">C լեզվում օգտագործողից մուտք ստանալու համար օգտագործում ենք <code>scanf()</code> ֆունկցիան։</p>
              <ul class="step-list">
                <li><code>int</code> մուտք,</li>
                <li><code>float</code> և <code>double</code> մուտք,</li>
                <li>մի քանի մուտք միաժամանակ։</li>
              </ul>
              <p class="step-text">Սկսենք ամբողջ թվի մուտքից։</p>
            `
          },
          {
            title: "int մուտքի ստացում",
            html: `
              <div class="light-code-card">
                <pre id="pre-scan-int">#include &lt;stdio.h&gt;

int main() {
    int id;
    printf("Enter an integer: ");

    scanf("%d", &amp;id);
    printf("id = %d", id);

    return 0;
}</pre>
                <textarea id="editor-scan-int" class="inline-editor" style="display:none;">#include &lt;stdio.h&gt;

int main() {
    int id;
    printf("Enter an integer: ");

    scanf("%d", &amp;id);
    printf("id = %d", id);

    return 0;
}</textarea>
                <div class="try-row">
                  <button class="try-btn" type="button" data-inline-try="scan-int">Փորձիր ինքդ</button>
                  <button class="try-btn run" type="button" data-inline-run="scan-int" style="display:none;">▶ Գործարկել</button>
                </div>
              </div>
              <div class="output-box" id="output-scan-int">Enter an integer: id = 25</div>
              <p class="step-text"><strong>Նշում․</strong> <code>scanf()</code>-ի ներսում <code>id</code>-ի փոխարեն պետք է օգտագործել <code>&amp;id</code> (փոփոխականի հասցեն)։ Հասցեների մասին ավելի մանրամասն կսովորենք ցուցիչների դասում։</p>
            `
          },
          {
            title: "double և float մուտքի ստացում",
            html: `
              <p class="step-text">Կարող ենք ստանալ <code>double</code> և <code>float</code> մուտք նույն եղանակով՝ <code>double</code>-ի համար օգտագործելով <code>%lf</code>, իսկ <code>float</code>-ի համար՝ <code>%f</code>։</p>
              <div class="light-code-card">
                <pre id="pre-scan-float">#include &lt;stdio.h&gt;

int main() {
    float num1;
    double num2;

    printf("Enter a number: ");
    scanf("%f", &amp;num1);
    printf("Enter another number: ");
    scanf("%lf", &amp;num2);

    printf("num1 = %f\\n", num1);
    printf("num2 = %lf", num2);
    return 0;
}</pre>
                <textarea id="editor-scan-float" class="inline-editor" style="display:none;">#include &lt;stdio.h&gt;

int main() {
    float num1;
    double num2;

    printf("Enter a number: ");
    scanf("%f", &amp;num1);
    printf("Enter another number: ");
    scanf("%lf", &amp;num2);

    printf("num1 = %f\\n", num1);
    printf("num2 = %lf", num2);
    return 0;
}</textarea>
                <div class="try-row">
                  <button class="try-btn" type="button" data-inline-try="scan-float">Փորձիր ինքդ</button>
                  <button class="try-btn run" type="button" data-inline-run="scan-float" style="display:none;">▶ Գործարկել</button>
                </div>
              </div>
              <div class="output-box" id="output-scan-float">Enter a number: Enter another number: num1 = 25.000000
num2 = 25.000000</div>
              <p class="step-text">Հաջորդ քայլում կսովորենք ստանալ մի քանի մուտք մեկ հրամանով։</p>
            `
          },
          {
            title: "Մի քանի մուտքերի ստացում",
            html: `
              <div class="light-code-card">
                <pre id="pre-scan-multi">#include &lt;stdio.h&gt;

int main() {
    int num1;
    double num2;

    printf("Enter two numbers: ");
    scanf("%d%lf", &amp;num1, &amp;num2);

    printf("num1 = %d\\n", num1);
    printf("num2 = %lf", num2);
    return 0;
}</pre>
                <textarea id="editor-scan-multi" class="inline-editor" style="display:none;">#include &lt;stdio.h&gt;

int main() {
    int num1;
    double num2;

    printf("Enter two numbers: ");
    scanf("%d%lf", &amp;num1, &amp;num2);

    printf("num1 = %d\\n", num1);
    printf("num2 = %lf", num2);
    return 0;
}</textarea>
                <div class="try-row">
                  <button class="try-btn" type="button" data-inline-try="scan-multi">Փորձիր ինքդ</button>
                  <button class="try-btn run" type="button" data-inline-run="scan-multi" style="display:none;">▶ Գործարկել</button>
                </div>
              </div>
              <div class="output-box" id="output-scan-multi">Enter two numbers: num1 = 25
num2 = 25.000000</div>
              <p class="step-text"><code>scanf("%d%lf", &amp;num1, &amp;num2);</code> հրամանում առաջին ամբողջ թիվը պահվում է <code>num1</code>-ում (<code>%d</code>), իսկ երկրորդ իրական թիվը՝ <code>num2</code>-ում (<code>%lf</code>)։</p>
            `
          },
          {
            title: "Ամփոփում․ Մուտք և ելք",
            html: `
              <h2 class="step-subtitle">Հիմնական կետեր</h2>
              <ul class="step-list">
                <li><code>printf()</code> ֆունկցիան տպում է ելքը էկրանին։</li>
                <li><code>scanf()</code> ֆունկցիան ստանում է մուտք օգտագործողից։</li>
              </ul>
              <h2 class="step-subtitle">Ձևաչափի նշիչներ</h2>
              <table class="summary-table">
                <thead>
                  <tr>
                    <th>Տվյալների տիպ</th>
                    <th>Ձևաչափի նշիչ</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td><code>int</code></td><td><code>%d</code></td></tr>
                  <tr><td><code>double</code></td><td><code>%lf</code></td></tr>
                  <tr><td><code>float</code></td><td><code>%f</code></td></tr>
                  <tr><td><code>char</code></td><td><code>%c</code></td></tr>
                  <tr><td><code>long int</code></td><td><code>%ld</code></td></tr>
                  <tr><td><code>long double</code></td><td><code>%Lf</code></td></tr>
                </tbody>
              </table>
              <p class="step-text">Հաջորդ դասում կսովորենք մեկնաբանությունների մասին և թե ինչու են դրանք օգտագործվում։</p>
            `
          }
        ]
      },
      {
        title: "Մեկնաբանություններ",
        type: "steps",
        steps: [
          {
            title: "Մեկնաբանություններ",
            html: `
              <p class="step-text">Մեկնաբանությունները հուշումներ են, որոնք կարող ենք ավելացնել մեր ծրագրին՝ կոդն ավելի հասկանալի դարձնելու համար։ Մեկնաբանությունները նախատեսված են կոդը կարդացող մարդկանց համար․ C կոմպիլյատորները դրանք ամբողջությամբ անտեսում են։</p>
              <p class="step-text">Հաջորդ քայլում կտեսնենք, թե ինչպես կարելի է ստեղծել մեկնաբանություններ C ծրագրավորման մեջ։</p>
            `
          },
          {
            title: "Մեկտող մեկնաբանություն",
            html: `
              <p class="step-text">Մեկտող մեկնաբանությունները սկսվում են երկու թեք գծով՝ <code>//</code>։ Օրինակ՝</p>
              <div class="light-code-card">
                <pre id="pre-comment-single">#include &lt;stdio.h&gt;

int main() {
    int age;
    printf("Enter your age: ");

    // take age input from the user
    scanf("%d", &amp;age);
    printf("age = %d", age);

    return 0;
}</pre>
                <textarea id="editor-comment-single" class="inline-editor" style="display:none;">#include &lt;stdio.h&gt;

int main() {
    int age;
    printf("Enter your age: ");

    // take age input from the user
    scanf("%d", &amp;age);
    printf("age = %d", age);

    return 0;
}</textarea>
                <div class="try-row">
                  <button class="try-btn" type="button" data-inline-try="comment-single">Փորձիր ինքդ</button>
                  <button class="try-btn run" type="button" data-inline-run="comment-single" style="display:none;">▶ Գործարկել</button>
                </div>
              </div>
              <div class="output-box" id="output-comment-single">Enter your age: age = 25</div>
              <p class="step-text">Այստեղ <code>// take age input from the user</code> տողը մեկնաբանություն է։ C կոմպիլյատորը չի կատարում այս տողը․ այն միայն կոդը կարդացող մարդկանց համար է։</p>
            `
          },
          {
            title: "Մեկտող մեկնաբանություն (Մաս II)",
            html: `
              <p class="step-text">Մենք կարող ենք մեկնաբանություններ ավելացնել նաև հրամանի վերջում՝ այսպես։</p>
              <div class="light-code-card">
                <pre id="pre-comment-inline">#include &lt;stdio.h&gt;

int main() {
    int age;
    printf("Enter your age: ");

    scanf("%d", &amp;age); // take age input
    printf("age = %d", age); // print age

    return 0;
}</pre>
                <textarea id="editor-comment-inline" class="inline-editor" style="display:none;">#include &lt;stdio.h&gt;

int main() {
    int age;
    printf("Enter your age: ");

    scanf("%d", &amp;age); // take age input
    printf("age = %d", age); // print age

    return 0;
}</textarea>
                <div class="try-row">
                  <button class="try-btn" type="button" data-inline-try="comment-inline">Փորձիր ինքդ</button>
                  <button class="try-btn run" type="button" data-inline-run="comment-inline" style="display:none;">▶ Գործարկել</button>
                </div>
              </div>
              <div class="output-box" id="output-comment-inline">Enter your age: age = 25</div>
              <p class="step-text">Այստեղ <code>// take age input</code>-ը և <code>// print age</code>-ը մեկնաբանություններ են։</p>
            `
          },
          {
            title: "Բազմատող մեկնաբանություններ",
            html: `
              <p class="step-text">C լեզվում բազմատող մեկնաբանությունները սկսվում են <code>/*</code>-ով և ավարտվում <code>*/</code>-ով։ Օրինակ՝</p>
              <div class="light-code-card">
                <pre id="pre-comment-multi">/* Program to take age input
from the user and print it.
*/

#include &lt;stdio.h&gt;

int main() {
    int age;
    printf("Enter your age: ");

    scanf("%d", &amp;age);
    printf("age = %d", age);

    return 0;
}</pre>
                <textarea id="editor-comment-multi" class="inline-editor" style="display:none;">/* Program to take age input
from the user and print it.
*/

#include &lt;stdio.h&gt;

int main() {
    int age;
    printf("Enter your age: ");

    scanf("%d", &amp;age);
    printf("age = %d", age);

    return 0;
}</textarea>
                <div class="try-row">
                  <button class="try-btn" type="button" data-inline-try="comment-multi">Փորձիր ինքդ</button>
                  <button class="try-btn run" type="button" data-inline-run="comment-multi" style="display:none;">▶ Գործարկել</button>
                </div>
              </div>
              <div class="output-box" id="output-comment-multi">Enter your age: age = 25</div>
              <p class="step-text">Այստեղ <code>/* ... */</code> բլոկը մեկնաբանություն է և անտեսվում է կոմպիլյատորի կողմից։</p>
            `
          }
        ]
      },
      {
        title: "Օպերատորներ",
        type: "steps",
        steps: [
          {
            title: "Օպերատորներ",
            html: `
              <p class="step-text">Նախորդ դասերում ծանոթացանք փոփոխականներին և արժեքներին։ Այժմ կսովորենք կատարել գործողություններ՝ գումարում, հանում և այլն՝ այդ արժեքների ու փոփոխականների վրա։</p>
              <p class="step-text">Այդ գործողությունների համար օգտագործում ենք <strong>օպերատորներ</strong>։ Օրինակ՝ <code>+</code>-ը գումարման օպերատոր է։</p>
              <p class="step-text">Այս դասում կենտրոնանալու ենք երկու հիմնական տեսակի վրա՝</p>
              <ul class="step-list">
                <li><strong>Թվաբանական օպերատորներ</strong> (Arithmetic operators)</li>
                <li><strong>Վերագրման օպերատորներ</strong> (Assignment operators)</li>
              </ul>
              <p class="step-text">Սկսենք ամենատարածված վերագրման օպերատորից՝ <code>=</code>։</p>
            `
          },
          {
            title: "= օպերատորը",
            html: `
              <p class="step-text">Մենք արդեն բազմիցս օգտագործել ենք <code>=</code> վերագրման օպերատորը։ Օրինակ՝</p>
              <div class="light-code-card"><pre>double salary = 956.45;</pre></div>
              <p class="step-text"><code>=</code> օպերատորը աջ կողմի արժեքը վերագրում է ձախ կողմի փոփոխականին։ Այստեղ <code>salary</code>-ի արժեքը կլինի <code>956.45</code>։</p>
              <p class="step-text">Հաջորդ քայլում կտեսնենք, թե ինչպես կարելի է մի փոփոխականի արժեքը վերագրել մյուսին։</p>
            `
          },
          {
            title: "Օրինակ․ Մի փոփոխականի արժեքի վերագրում մյուսին",
            html: `
              <div class="light-code-card">
                <pre id="pre-op-assign">#include &lt;stdio.h&gt;

int main() {
    int num1 = 15, num2 = 100;

    // assign the value of num2 to num1
    num1 = num2;
    printf("num1 is %d", num1);

    return 0;
}</pre>
                <textarea id="editor-op-assign" class="inline-editor" style="display:none;">#include &lt;stdio.h&gt;

int main() {
    int num1 = 15, num2 = 100;

    // assign the value of num2 to num1
    num1 = num2;
    printf("num1 is %d", num1);

    return 0;
}</textarea>
                <div class="try-row">
                  <button class="try-btn" type="button" data-inline-try="op-assign">Փորձիր ինքդ</button>
                  <button class="try-btn run" type="button" data-inline-run="op-assign" style="display:none;">▶ Գործարկել</button>
                </div>
              </div>
              <div class="output-box" id="output-op-assign">num1 is 100</div>
              <p class="step-text"><code>num1 = num2;</code> հրամանը <code>num2</code>-ի արժեքը (<code>100</code>) վերագրում է <code>num1</code>-ին։ Այժմ անցնենք թվաբանական օպերատորներին։</p>
            `
          },
          {
            title: "Թվաբանական օպերատորներ",
            html: `
              <p class="step-text">Թվաբանական օպերատորները կատարում են գումարման, հանման, բազմապատկման, բաժանման և մնացորդի գործողություններ։</p>
              <table class="summary-table">
                <thead>
                  <tr>
                    <th>Օպերատոր</th>
                    <th>Նշանակություն</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td><code>+</code></td><td>գումարում</td></tr>
                  <tr><td><code>-</code></td><td>հանում</td></tr>
                  <tr><td><code>*</code></td><td>բազմապատկում</td></tr>
                  <tr><td><code>/</code></td><td>բաժանում</td></tr>
                  <tr><td><code>%</code></td><td>բաժանման մնացորդ (modulo)</td></tr>
                  <tr><td><code>++</code></td><td>մեծացում 1-ով</td></tr>
                  <tr><td><code>--</code></td><td>փոքրացում 1-ով</td></tr>
                </tbody>
              </table>
            `
          },
          {
            title: "Օրինակ․ Գումարում, հանում և բազմապատկում",
            html: `
              <div class="light-code-card">
                <pre id="pre-op-arith">#include &lt;stdio.h&gt;

int main() {
    int a = 9, b = 4;
    int sum, difference, product;

    sum = a + b;
    printf("a + b = %d\\n", sum);

    difference = a - b;
    printf("a - b = %d\\n", difference);

    product = a * b;
    printf("a * b = %d\\n", product);

    return 0;
}</pre>
                <textarea id="editor-op-arith" class="inline-editor" style="display:none;">#include &lt;stdio.h&gt;

int main() {
    int a = 9, b = 4;
    int sum, difference, product;

    sum = a + b;
    printf("a + b = %d\\n", sum);

    difference = a - b;
    printf("a - b = %d\\n", difference);

    product = a * b;
    printf("a * b = %d\\n", product);

    return 0;
}</textarea>
                <div class="try-row">
                  <button class="try-btn" type="button" data-inline-try="op-arith">Փորձիր ինքդ</button>
                  <button class="try-btn run" type="button" data-inline-run="op-arith" style="display:none;">▶ Գործարկել</button>
                </div>
              </div>
              <div class="output-box" id="output-op-arith">a + b = 13
a - b = 5
a * b = 36</div>
              <p class="step-text">Նախ հաշվարկվում է աջ կողմի արտահայտությունը (օրինակ՝ <code>a + b</code>), ապա արդյունքը <code>=</code>-ով վերագրվում է ձախ փոփոխականին։</p>
            `
          },
          {
            title: "/ և % օպերատորները",
            html: `
              <p class="step-text">Եթե <code>a</code>-ն և <code>b</code>-ն ամբողջ թվեր են՝</p>
              <ul class="step-list">
                <li><code>a / b</code> — տալիս է ամբողջ քանորդը,</li>
                <li><code>a % b</code> — տալիս է բաժանման մնացորդը։</li>
              </ul>
              <p class="step-text">Օրինակ՝ <code>13</code>-ը <code>4</code>-ի բաժանելիս քանորդը <code>3</code> է, մնացորդը՝ <code>1</code>։</p>
              <div class="light-code-card">
                <pre id="pre-op-divmod">#include &lt;stdio.h&gt;

int main() {
    int a = 13, b = 4;
    int quotient, remainder;

    quotient = a / b;
    remainder = a % b;

    printf("quotient = %d\\n", quotient); // 3
    printf("remainder = %d", remainder); // 1

    return 0;
}</pre>
                <textarea id="editor-op-divmod" class="inline-editor" style="display:none;">#include &lt;stdio.h&gt;

int main() {
    int a = 13, b = 4;
    int quotient, remainder;

    quotient = a / b;
    remainder = a % b;

    printf("quotient = %d\\n", quotient); // 3
    printf("remainder = %d", remainder); // 1

    return 0;
}</textarea>
                <div class="try-row">
                  <button class="try-btn" type="button" data-inline-try="op-divmod">Փորձիր ինքդ</button>
                  <button class="try-btn run" type="button" data-inline-run="op-divmod" style="display:none;">▶ Գործարկել</button>
                </div>
              </div>
              <div class="output-box" id="output-op-divmod">quotient = 3
remainder = 1</div>
              <p class="step-text"><strong>Նշում․</strong> <code>%</code> օպերատորը կարելի է կիրառել միայն ամբողջ թվերի վրա։</p>
            `
          },
          {
            title: "Կոտորակային թվերի բաժանում",
            html: `
              <p class="step-text">Երբ <code>/</code> օպերատորը կիրառվում է լողացող ստորակետով (<code>double</code>/<code>float</code>) թվերի վրա, արդյունքը նույնպես կոտորակային թիվ է։</p>
              <div class="light-code-card">
                <pre id="pre-op-floatdiv">#include &lt;stdio.h&gt;

int main() {
    int a = 13, b = 4, integer_result;
    double c = 13.0, d = 4.0, double_result;

    integer_result = a / b;
    double_result = c / d;

    printf("integer result = %d\\n", integer_result);
    printf("double result = %lf", double_result);

    return 0;
}</pre>
                <textarea id="editor-op-floatdiv" class="inline-editor" style="display:none;">#include &lt;stdio.h&gt;

int main() {
    int a = 13, b = 4, integer_result;
    double c = 13.0, d = 4.0, double_result;

    integer_result = a / b;
    double_result = c / d;

    printf("integer result = %d\\n", integer_result);
    printf("double result = %lf", double_result);

    return 0;
}</textarea>
                <div class="try-row">
                  <button class="try-btn" type="button" data-inline-try="op-floatdiv">Փորձիր ինքդ</button>
                  <button class="try-btn run" type="button" data-inline-run="op-floatdiv" style="display:none;">▶ Գործարկել</button>
                </div>
              </div>
              <div class="output-box" id="output-op-floatdiv">integer result = 3
double result = 3.250000</div>
            `
          },
          {
            title: "Այլ վերագրման օպերատորներ",
            html: `
              <p class="step-text">Բացի <code>=</code>-ից, C-ում կան նաև բարդ վերագրման օպերատորներ՝</p>
              <table class="summary-table">
                <thead>
                  <tr>
                    <th>Օպերատոր</th>
                    <th>Օրինակ</th>
                    <th>Համարժեք է</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td><code>+=</code></td><td><code>a += b;</code></td><td><code>a = a + b;</code></td></tr>
                  <tr><td><code>-=</code></td><td><code>a -= b;</code></td><td><code>a = a - b;</code></td></tr>
                  <tr><td><code>*=</code></td><td><code>a *= b;</code></td><td><code>a = a * b;</code></td></tr>
                  <tr><td><code>/=</code></td><td><code>a /= b;</code></td><td><code>a = a / b;</code></td></tr>
                  <tr><td><code>%=</code></td><td><code>a %= b;</code></td><td><code>a = a % b;</code></td></tr>
                </tbody>
              </table>
              <div class="light-code-card">
                <pre id="pre-op-compound">#include &lt;stdio.h&gt;

int main() {
    int a = 13, b = 4;

    a += b; // a = a + b;
    printf("a = %d\\n", a); // a = 17

    a -= 10; // a = a - 10
    printf("a = %d", a); // a = 7

    return 0;
}</pre>
                <textarea id="editor-op-compound" class="inline-editor" style="display:none;">#include &lt;stdio.h&gt;

int main() {
    int a = 13, b = 4;

    a += b; // a = a + b;
    printf("a = %d\\n", a); // a = 17

    a -= 10; // a = a - 10
    printf("a = %d", a); // a = 7

    return 0;
}</textarea>
                <div class="try-row">
                  <button class="try-btn" type="button" data-inline-try="op-compound">Փորձիր ինքդ</button>
                  <button class="try-btn run" type="button" data-inline-run="op-compound" style="display:none;">▶ Գործարկել</button>
                </div>
              </div>
              <div class="output-box" id="output-op-compound">a = 17
a = 7</div>
            `
          },
          {
            title: "Օպերատորների կատարման հերթականությունը",
            html: `
              <p class="step-text">Արտահայտություններում օպերատորները կատարվում են ըստ առաջնահերթության։ Օրինակ՝</p>
              <div class="light-code-card">
                <pre id="pre-op-prec">#include &lt;stdio.h&gt;

int main() {
    int a;
    a = 10 - 4 * 2;

    printf("%d", a); // Output: 2
    return 0;
}</pre>
                <textarea id="editor-op-prec" class="inline-editor" style="display:none;">#include &lt;stdio.h&gt;

int main() {
    int a;
    a = 10 - 4 * 2;

    printf("%d", a); // Output: 2
    return 0;
}</textarea>
                <div class="try-row">
                  <button class="try-btn" type="button" data-inline-try="op-prec">Փորձիր ինքդ</button>
                  <button class="try-btn run" type="button" data-inline-run="op-prec" style="display:none;">▶ Գործարկել</button>
                </div>
              </div>
              <div class="output-box" id="output-op-prec">2</div>
              <p class="step-text">Այստեղ նախ կատարվում է <code>4 * 2</code>-ը (<code>8</code>), հետո <code>10 - 8</code>-ը (<code>2</code>)։ Ավելի պարզ կարդալու համար գրում ենք՝ <code>a = 10 - (4 * 2);</code>։</p>
              <p class="step-text"><code>()</code> փակագծերն ունեն ամենաբարձր առաջնահերթությունը։ Հաջորդ թեման՝ տիպերի փոխակերպումը։</p>
            `
          }
        ]
      },
      {
        title: "Տիպերի փոխակերպում",
        type: "steps",
        steps: [
          {
            title: "Տիպերի փոխակերպում",
            html: `
              <p class="step-text">C ծրագրավորման մեջ որոշ դեպքերում հնարավոր է տվյալները մի տիպից փոխակերպել մյուսին։ Սկսենք պարզ օրինակից։</p>
              <div class="light-code-card">
                <pre id="pre-tc-implicit">#include &lt;stdio.h&gt;

int main() {
    double x;
    x = 5;
    printf("%lf", x); // 5.000000

    return 0;
}</pre>
                <textarea id="editor-tc-implicit" class="inline-editor" style="display:none;">#include &lt;stdio.h&gt;

int main() {
    double x;
    x = 5;
    printf("%lf", x); // 5.000000

    return 0;
}</textarea>
                <div class="try-row">
                  <button class="try-btn" type="button" data-inline-try="tc-implicit">Փորձիր ինքդ</button>
                  <button class="try-btn run" type="button" data-inline-run="tc-implicit" style="display:none;">▶ Գործարկել</button>
                </div>
              </div>
              <div class="output-box" id="output-tc-implicit">5.000000</div>
              <p class="step-text">Այստեղ <code>5</code> ամբողջ արժեքը վերագրվում է <code>double</code> տիպի <code>x</code> փոփոխականին։ Կոմպիլյատորը ինքնաբերաբար <code>5</code>-ը դարձնում է <code>5.000000</code>։ Սա կոչվում է <strong>ոչ բացահայտ (implicit) փոխակերպում</strong>։</p>
            `
          },
          {
            title: "Օրինակ․ Տիպերի փոխակերպում",
            html: `
              <p class="step-text">Այս օրինակում կգումարենք <code>double</code> և <code>int</code> արժեքներ։</p>
              <div class="light-code-card">
                <pre id="pre-tc-add">#include &lt;stdio.h&gt;

int main() {
    double n1 = 5.4, sum;

    sum = 5 + n1;

    printf("%lf", sum); // 10.400000

    return 0;
}</pre>
                <textarea id="editor-tc-add" class="inline-editor" style="display:none;">#include &lt;stdio.h&gt;

int main() {
    double n1 = 5.4, sum;

    sum = 5 + n1;

    printf("%lf", sum); // 10.400000

    return 0;
}</textarea>
                <div class="try-row">
                  <button class="try-btn" type="button" data-inline-try="tc-add">Փորձիր ինքդ</button>
                  <button class="try-btn run" type="button" data-inline-run="tc-add" style="display:none;">▶ Գործարկել</button>
                </div>
              </div>
              <div class="output-box" id="output-tc-add">10.400000</div>
              <p class="step-text"><code>sum = 5 + n1;</code> հրամանում <code>5</code>-ը ինքնաբերաբար փոխակերպվում է <code>5.0</code>-ի՝ <code>n1</code>-ին գումարվելուց առաջ։</p>
            `
          },
          {
            title: "Տվյալների կորուստ փոխակերպման ժամանակ",
            html: `
              <p class="step-text">Երբ ավելի մեծ չափի տվյալը փոխակերպվում է ավելի փոքր չափի տիպի (օրինակ՝ <code>double</code> → <code>int</code>), կարող է տեղի ունենալ տվյալների կորուստ։</p>
              <div class="light-code-card">
                <pre id="pre-tc-loss">#include &lt;stdio.h&gt;

int main() {
    double a = 5.4;
    int sum, b = 5;
    sum = a + b;

    printf("%d", sum); // 10
    return 0;
}</pre>
                <textarea id="editor-tc-loss" class="inline-editor" style="display:none;">#include &lt;stdio.h&gt;

int main() {
    double a = 5.4;
    int sum, b = 5;
    sum = a + b;

    printf("%d", sum); // 10
    return 0;
}</textarea>
                <div class="try-row">
                  <button class="try-btn" type="button" data-inline-try="tc-loss">Փորձիր ինքդ</button>
                  <button class="try-btn run" type="button" data-inline-run="tc-loss" style="display:none;">▶ Գործարկել</button>
                </div>
              </div>
              <div class="output-box" id="output-tc-loss">10</div>
              <p class="step-text">Քանի որ <code>sum</code>-ը <code>int</code> է, ստորակետից հետո մասը կորչում է։</p>
            `
          },
          {
            title: "Բացահայտ (Explicit) տիպերի փոխակերպում",
            html: `
              <p class="step-text">Կարող ենք տվյալները մի տիպից մյուսին փոխակերպել նաև ձեռքով՝ <strong>բացահայտ փոխակերպմամբ (casting)</strong>։</p>
              <div class="light-code-card">
                <pre id="pre-tc-explicit">#include &lt;stdio.h&gt;

int main() {
    int a = 48, b = 7;
    double result;
    result = (double) a / b;

    printf("%lf", result); // 6.857143
    return 0;
}</pre>
                <textarea id="editor-tc-explicit" class="inline-editor" style="display:none;">#include &lt;stdio.h&gt;

int main() {
    int a = 48, b = 7;
    double result;
    result = (double) a / b;

    printf("%lf", result); // 6.857143
    return 0;
}</textarea>
                <div class="try-row">
                  <button class="try-btn" type="button" data-inline-try="tc-explicit">Փորձիր ինքդ</button>
                  <button class="try-btn run" type="button" data-inline-run="tc-explicit" style="display:none;">▶ Գործարկել</button>
                </div>
              </div>
              <div class="output-box" id="output-tc-explicit">6.857143</div>
              <p class="step-text"><code>result = (double) a / b;</code> հրամանում <code>a</code>-ն բացահայտ դարձնում ենք <code>double</code>, որպեսզի բաժանումը լինի կոտորակային։ Նույն կերպ <code>(int)</code>-ով կարող ենք դարձնել ամբողջ թիվ։</p>
            `
          }
        ]
      },
      {
        title: "Անցնել թեստը",
        type: "quiz",
        question: "Ո՞ր ֆունկցիայից է սկսվում C ծրագրի կատարումը։",
        options: ["start()", "main()", "program()"],
        answerIndex: 1,
        explanation: "Ճիշտ է։ C լեզվում կատարումը միշտ սկսվում է main() ֆունկցիայից։"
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
  { id: "task-1", level: "Հեշտ", title: "Առաջադրանք 1․ Ողջույնի տպում", description: "Տպեք «Barev Hayastan!» տեքստը։", expectedOutput: "Barev Hayastan!", hint: 'Օգտագործեք printf("Barev Hayastan!");', starterCode: '#include <stdio.h>\n\nint main() {\n    // Գրեք ձեր կոդը այստեղ\n    return 0;\n}' },
  { id: "task-2", level: "Հեշտ", title: "Առաջադրանք 2․ Նոր տող (\\n)", description: "Տպեք «Line 1»-ը առաջին տողում և «Line 2»-ը երկրորդ տողում։", expectedOutput: "Line 1\nLine 2", hint: 'Օգտագործեք printf("Line 1\\nLine 2");', starterCode: '#include <stdio.h>\n\nint main() {\n    return 0;\n}' },
  { id: "task-3", level: "Հեշտ", title: "Առաջադրանք 3․ int փոփոխականի տպում", description: "Տպեք «Tariq: 25»՝ օգտագործելով age փոփոխականը։", expectedOutput: "Tariq: 25", hint: 'Օգտագործեք printf("Tariq: %d", age);', starterCode: "#include <stdio.h>\n\nint main() {\n    int age = 25;\n    return 0;\n}" },
  { id: "task-4", level: "Հեշտ", title: "Առաջադրանք 4․ char սիմվոլի տպում", description: "Տպեք «Tar: h»՝ օգտագործելով c փոփոխականը և %c նշիչը։", expectedOutput: "Tar: h", hint: 'Օգտագործեք printf("Tar: %c", c);', starterCode: "#include <stdio.h>\n\nint main() {\n    char c = 'h';\n    return 0;\n}" },
  { id: "task-5", level: "Միջին", title: "Առաջադրանք 5․ Մի քանի փոփոխական", description: "Տպեք «age: 25, score: 95.50»՝ օգտագործելով %d և %.2f նշիչները։", expectedOutput: "age: 25, score: 95.50", hint: 'Օգտագործեք printf("age: %d, score: %.2f", age, score);', starterCode: "#include <stdio.h>\n\nint main() {\n    int age = 25;\n    double score = 95.5;\n    return 0;\n}" },
  { id: "task-6", level: "Միջին", title: "Առաջադրանք 6․ scanf() և մեկնաբանություն", description: "Ավելացրեք մեկնաբանություն, կարդացեք id-ն scanf(\"%d\", &id);-ով և տպեք «id = 25»։", expectedOutput: "id = 25", hint: 'Օգտագործեք scanf("%d", &id); և printf("id = %d", id);', starterCode: '#include <stdio.h>\n\nint main() {\n    int id;\n    // Ավելացրեք մուտքագրումը\n    return 0;\n}' },
  { id: "task-7", level: "Միջին", title: "Առաջադրանք 7․ for ցիկլ", description: "Տպեք «1 2 3 4 5 » ելքը՝ օգտագործելով for ցիկլ։", expectedOutput: "1 2 3 4 5 ", hint: 'Օգտագործեք for (int i = 1; i <= 5; i++) printf("%d ", i);', starterCode: '#include <stdio.h>\n\nint main() {\n    for (int i = 1; i <= 5; i++) {\n        printf("%d ", i);\n    }\n    return 0;\n}' },
  { id: "task-8", level: "Միջին", title: "Առաջադրանք 8․ if / else պայման", description: "Եթե score >= 75, տպեք «Pass», հակառակ դեպքում՝ «Fail»։", expectedOutput: "Pass", hint: 'Օգտագործեք if (score >= 75) { printf("Pass"); }', starterCode: '#include <stdio.h>\n\nint main() {\n    int score = 85;\n    return 0;\n}' },
  { id: "task-9", level: "Բարդ", title: "Առաջադրանք 9․ while հաշվիչ", description: "Նվազեցրեք n-ը 3-ից մինչև 1 և տպեք «3 2 1 »։", expectedOutput: "3 2 1 ", hint: 'Օգտագործեք while (n > 0) { printf("%d ", n); n--; }', starterCode: '#include <stdio.h>\n\nint main() {\n    int n = 3;\n    return 0;\n}' },
  { id: "task-10", level: "Բարդ", title: "Առաջադրանք 10․ Զանգված և ցուցիչ", description: "Ստեղծեք arr[3] = {10, 20, 30} զանգվածը, ptr ցուցիչը և տպեք «30» (օգտագործելով *(ptr + 2))։", expectedOutput: "30", hint: 'Օգտագործեք int *ptr = arr; և printf("%d", *(ptr + 2));', starterCode: '#include <stdio.h>\n\nint main() {\n    int arr[3] = {10, 20, 30};\n    int *ptr = arr;\n    return 0;\n}' },
  { id: "task-11", level: "Հեշտ", title: "Առաջադրանք 11․ Երկու թվերի գումարը", description: "Հաշվեք a = 12 և b = 8 թվերի գումարը և տպեք «Sum = 20»։", expectedOutput: "Sum = 20", hint: 'Օգտագործեք printf("Sum = %d", a + b);', starterCode: '#include <stdio.h>\n\nint main() {\n    int a = 12, b = 8;\n    return 0;\n}' },
  { id: "task-12", level: "Հեշտ", title: "Առաջադրանք 12․ Նշանի փոփոխում", description: "Տպեք x = 7 թվի հակառակ նշանով արժեքը՝ «-7»։", expectedOutput: "-7", hint: 'Օգտագործեք printf("%d", -x);', starterCode: '#include <stdio.h>\n\nint main() {\n    int x = 7;\n    return 0;\n}' },
  { id: "task-13", level: "Հեշտ", title: "Առաջադրանք 13․ Տարիքի հաշվարկ (2026)", description: "Հաշվեք 1981 ծննդյան տարեթվի տարիքը 2026 թ.-ի դրությամբ և տպեք «Age: 45»։", expectedOutput: "Age: 45", hint: 'Օգտագործեք int age = 2026 - birthYear;', starterCode: '#include <stdio.h>\n\nint main() {\n    int birthYear = 1981;\n    return 0;\n}' },
  { id: "task-14", level: "Հեշտ", title: "Առաջադրանք 14․ Ուղղանկյան պարագիծ և մակերես", description: "a = 5 և b = 4 ուղղանկյան համար տպեք «P = 18, S = 20»։", expectedOutput: "P = 18, S = 20", hint: 'P = 2 * (a + b), S = a * b', starterCode: '#include <stdio.h>\n\nint main() {\n    int a = 5, b = 4;\n    return 0;\n}' },
  { id: "task-15", level: "Միջին", title: "Առաջադրանք 15․ Ցելսիուս → Ֆարենհայտ", description: "Փոխակերպեք c = 100 Ցելսիուսը Ֆարենհայտի (F = c * 1.8 + 32) և տպեք «F = 212.0»։", expectedOutput: "F = 212.0", hint: 'Օգտագործեք printf("F = %.1f", c * 1.8 + 32);', starterCode: '#include <stdio.h>\n\nint main() {\n    double c = 100;\n    return 0;\n}' },
  { id: "task-16", level: "Միջին", title: "Առաջադրանք 16․ Բիթային Even / Odd", description: "Առանց %-ի, բիթային & օպերատորով ստուգեք x = 14-ը և տպեք «Even»։", expectedOutput: "Even", hint: 'Օգտագործեք if ((x & 1) == 0) printf("Even"); else printf("Odd");', starterCode: '#include <stdio.h>\n\nint main() {\n    int x = 14;\n    return 0;\n}' },
  { id: "task-17", level: "Միջին", title: "Առաջադրանք 17․ Եռակի օպերատոր (?:)", description: "Տպեք a = 15 և b = 9 թվերից փոքրը՝ «Min = 9»։", expectedOutput: "Min = 9", hint: 'Օգտագործեք int min = (a < b) ? a : b;', starterCode: '#include <stdio.h>\n\nint main() {\n    int a = 15, b = 9;\n    return 0;\n}' },
  { id: "task-18", level: "Միջին", title: "Առաջադրանք 18․ Բիթային տեղաշարժ (1 << n)", description: "Հաշվեք 2^5-ը << օպերատորով և տպեք «32»։", expectedOutput: "32", hint: 'Օգտագործեք printf("%d", 1 << 5);', starterCode: '#include <stdio.h>\n\nint main() {\n    int n = 5;\n    return 0;\n}' },
  { id: "task-19", level: "Բարդ", title: "Առաջադրանք 19․ Ֆակտորիալ (for)", description: "Հաշվեք 5!-ը for ցիկլով և տպեք «120»։", expectedOutput: "120", hint: 'Օգտագործեք int fact = 1; for (int i = 1; i <= 5; i++) fact *= i;', starterCode: '#include <stdio.h>\n\nint main() {\n    int n = 5, fact = 1;\n    return 0;\n}' },
  { id: "task-20", level: "Բարդ", title: "Առաջադրանք 20․ Քննության ստուգում", description: "Եթե score-ը 65..100 միջակայքում է, տպեք «Pass»։", expectedOutput: "Pass", hint: 'Օգտագործեք if (score >= 65 && score <= 100) printf("Pass");', starterCode: '#include <stdio.h>\n\nint main() {\n    int score = 83;\n    return 0;\n}' },
  { id: "task-21", level: "Հեշտ", title: "Առաջադրանք 21․ Ամբողջ քանորդ և մնացորդ", description: "a = 13, b = 4 դեպքում տպեք «quotient = 3, remainder = 1»։", expectedOutput: "quotient = 3, remainder = 1", hint: 'Օգտագործեք a / b և a % b օպերատորները։', starterCode: '#include <stdio.h>\n\nint main() {\n    int a = 13, b = 4;\n    return 0;\n}' },
  { id: "task-22", level: "Հեշտ", title: "Առաջադրանք 22․ Կոտորակային բաժանում", description: "c = 13.0, d = 4.0 դեպքում տպեք «3.25» (%.2lf)։", expectedOutput: "3.25", hint: 'Օգտագործեք printf("%.2lf", c / d);', starterCode: '#include <stdio.h>\n\nint main() {\n    double c = 13.0, d = 4.0;\n    return 0;\n}' },
  { id: "task-23", level: "Միջին", title: "Առաջադրանք 23․ Բարդ վերագրում (+=, -=)", description: "a = 13, b = 4 դեպքում կատարեք a += b; ապա a -= 10; և տպեք «a = 7»։", expectedOutput: "a = 7", hint: 'a += b; a -= 10; printf("a = %d", a);', starterCode: '#include <stdio.h>\n\nint main() {\n    int a = 13, b = 4;\n    return 0;\n}' },
  { id: "task-24", level: "Միջին", title: "Առաջադրանք 24․ Օպերատորների առաջնահերթություն", description: "Հաշվեք a = 10 - 4 * 2; և տպեք «2»։", expectedOutput: "2", hint: 'Բազմապատկումը կատարվում է հանումից առաջ՝ 10 - (4 * 2) = 2։', starterCode: '#include <stdio.h>\n\nint main() {\n    int a = 10 - 4 * 2;\n    return 0;\n}' },
  { id: "task-25", level: "Բարդ", title: "Առաջադրանք 25․ *= և %=", description: "a = 13 դեպքում կատարեք a *= 2; ապա a %= 5; և տպեք «a = 1»։", expectedOutput: "a = 1", hint: '13 * 2 = 26, 26 % 5 = 1։', starterCode: '#include <stdio.h>\n\nint main() {\n    int a = 13;\n    return 0;\n}' },
  { id: "task-26", level: "Հեշտ", title: "Առաջադրանք 26․ Ոչ բացահայտ փոխակերպում", description: "double x = 5; տպեք «5.000000»։", expectedOutput: "5.000000", hint: 'Օգտագործեք printf("%lf", x);', starterCode: '#include <stdio.h>\n\nint main() {\n    double x = 5;\n    return 0;\n}' },
  { id: "task-27", level: "Միջին", title: "Առաջադրանք 27․ Բացահայտ բաժանում ((double))", description: "a = 48, b = 7 դեպքում հաշվեք result = (double) a / b; և տպեք «6.857143»։", expectedOutput: "6.857143", hint: 'Օգտագործեք result = (double) a / b; և printf("%lf", result);', starterCode: '#include <stdio.h>\n\nint main() {\n    int a = 48, b = 7;\n    double result;\n    return 0;\n}' }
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
      if (ch === "\\" && next !== undefined) {
        out += next;
        i += 2;
        continue;
      }
      if (ch === '"') inString = false;
      i++;
      continue;
    }

    if (inChar) {
      out += ch;
      if (ch === "\\" && next !== undefined) {
        out += next;
        i += 2;
        continue;
      }
      if (ch === "'") inChar = false;
      i++;
      continue;
    }

    if (ch === '"') {
      inString = true;
      out += ch;
      i++;
      continue;
    }

    if (ch === "'") {
      inChar = true;
      out += ch;
      i++;
      continue;
    }

    if (ch === "/" && next === "/") {
      while (i < src.length && src[i] !== "\n") i++;
      continue;
    }

    if (ch === "/" && next === "*") {
      i += 2;
      while (i < src.length && !(src[i] === "*" && src[i + 1] === "/")) {
        if (src[i] === "\n") out += "\n";
        i++;
      }
      i += 2;
      continue;
    }

    out += ch;
    i++;
  }

  return out;
}

let completed = safeLoadJson("c_learn_done");
let practiceDone = safeLoadJson("c_learn_practice_done");
let activeChapterId = 1;
let expandedLessonIdx = 0;
let currentView = "chapters";
let activeStepIdx = 0;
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
  cleaned = cleaned.replace(/sizeof\s*\(\s*([a-zA-Z_]\w*)\s*\)/g, (_, name) => {
    if (Array.isArray(env.arrays[name])) return String(env.arrays[name].length * 4);
    if (env.types[name] === "long double") return "16";
    if (env.types[name] === "double" || env.types[name] === "long int") return "8";
    if (env.types[name] === "char") return "1";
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
    if (Array.isArray(env.arrays[ptr.target])) {
      return String(env.arrays[ptr.target][ptr.offset + offset] ?? 0);
    }
    return String(env.vars[ptr.target] ?? 0);
  });

  cleaned = cleaned.replace(/\*([a-zA-Z_]\w*)/g, (_, ptrName) => {
    const ptr = env.pointers[ptrName];
    if (!ptr) return "0";
    if (Array.isArray(env.arrays[ptr.target])) {
      return String(env.arrays[ptr.target][ptr.offset] ?? 0);
    }
    return String(env.vars[ptr.target] ?? 0);
  });

  cleaned = cleaned.replace(/\b([a-zA-Z_]\w*)\b/g, (token, name) => {
    if (token === "true") return "1";
    if (token === "false") return "0";
    if (name in env.vars) return String(env.vars[name]);
    return token;
  });

  if (!/^[0-9+\-*/().%\s<>=!&|^~eE-]+$/.test(cleaned)) {
    return cleaned;
  }

  try {
    const jsExpr = cleaned.replace(/([^=!<>])=([^=])/g, "$1===$2");
    const result = Function(`"use strict"; return (${jsExpr});`)();
    return typeof result === "boolean" ? (result ? 1 : 0) : result;
  } catch (_) {
    return 0;
  }
}

function formatPrintf(template, argsStr, env) {
  let text = String(template)
    .replace(/\\n/g, "\n")
    .replace(/\\t/g, "\t")
    .replace(/\\r/g, "");

  const args = [];
  if (argsStr && argsStr.trim()) {
    let cur = "";
    let quote = null;
    let depth = 0;
    for (const ch of argsStr) {
      if (quote) {
        cur += ch;
        if (ch === quote) quote = null;
      } else if (ch === '"' || ch === "'") {
        quote = ch;
        cur += ch;
      } else if (ch === "(" || ch === "[") {
        depth++;
        cur += ch;
      } else if (ch === ")" || ch === "]") {
        depth--;
        cur += ch;
      } else if (ch === "," && depth === 0) {
        args.push(cur.trim());
        cur = "";
      } else {
        cur += ch;
      }
    }
    if (cur.trim()) args.push(cur.trim());
  }

  let argIdx = 0;
  text = text.replace(/%(?:\.(\d+))?(z?[duifcsp]|l[df])/g, (match, prec, spec) => {
    const arg = args[argIdx++];
    if (arg === undefined) return match;

    if (spec === "s") {
      const m = arg.match(/^"(.*)"$/);
      if (m) return m[1].replace(/\\n/g, "\n");
      return String(env.strings[arg] ?? arg);
    }
    if (spec === "c") {
      const m = arg.match(/^'(.*)'$/);
      if (m) return m[1];
      const val = evalArithmeticExpr(arg, env);
      return typeof val === "number" ? String.fromCharCode(val) : String(val);
    }
    if (spec === "p") {
      return `0x${(0x7ffd0000 + argIdx * 16).toString(16)}`;
    }

    const val = Number(evalArithmeticExpr(arg, env));
    if (Number.isNaN(val)) return String(arg);
    if (spec === "f" || spec === "lf") {
      const decimals = prec ? Number(prec) : 6;
      return val.toFixed(decimals);
    }
    return String(Math.trunc(val));
  });

  return text;
}

function executeCBlock(lines, startIdx, endIdx, env, outputs) {
  let i = startIdx;
  while (i < endIdx) {
    const raw = lines[i].trim();
    if (!raw || raw.startsWith("#")) {
      i++;
      continue;
    }

    const scanfMatch = raw.match(/^scanf\s*\(\s*"([^"]*)"\s*,\s*([\s\S]*?)\s*\)\s*;?$/);
    if (scanfMatch) {
      const targets = scanfMatch[2].split(",").map(t => t.trim().replace(/^&/, ""));
      for (const name of targets) {
        if (name && !(name in env.vars)) env.vars[name] = 25;
      }
      i++;
      continue;
    }

    const forHeader = raw.match(/^for\s*\(([^;]*);([^;]*);([^\)]*)\)\s*(\{?)$/);
    if (forHeader) {
      const initPart = forHeader[1].trim();
      const condPart = forHeader[2].trim();
      const stepPart = forHeader[3].trim();
      let blockEnd = i + 1;
      let depth = raw.endsWith("{") ? 1 : 0;
      if (depth === 0 && lines[i + 1]?.trim().startsWith("{")) {
        blockEnd = i + 2;
        depth = 1;
      }
      if (depth > 0) {
        while (blockEnd < endIdx && depth > 0) {
          const t = lines[blockEnd].trim();
          depth += (t.match(/\{/g) || []).length - (t.match(/\}/g) || []).length;
          blockEnd++;
        }
      } else {
        blockEnd = Math.min(endIdx, i + 2);
      }

      if (initPart) executeCBlock([initPart + ";"], 0, 1, env, outputs);
      let guard = 0;
      while (guard++ < 500) {
        if (condPart && !evalArithmeticExpr(condPart, env)) break;
        const bodyStart = raw.endsWith("{") ? i + 1 : (lines[i + 1]?.trim().startsWith("{") ? i + 2 : i + 1);
        const bodyEnd = depth > 0 ? blockEnd - 1 : blockEnd;
        executeCBlock(lines, bodyStart, bodyEnd, env, outputs);
        if (stepPart) executeCBlock([stepPart + ";"], 0, 1, env, outputs);
      }
      i = blockEnd;
      continue;
    }

    const whileHeader = raw.match(/^while\s*\(([^\)]*)\)\s*(\{?)$/);
    if (whileHeader) {
      const cond = whileHeader[1].trim();
      let blockEnd = i + 1;
      let depth = raw.endsWith("{") ? 1 : 0;
      if (depth === 0 && lines[i + 1]?.trim().startsWith("{")) {
        blockEnd = i + 2;
        depth = 1;
      }
      if (depth > 0) {
        while (blockEnd < endIdx && depth > 0) {
          const t = lines[blockEnd].trim();
          depth += (t.match(/\{/g) || []).length - (t.match(/\}/g) || []).length;
          blockEnd++;
        }
      } else {
        blockEnd = Math.min(endIdx, i + 2);
      }

      let guard = 0;
      while (guard++ < 500 && evalArithmeticExpr(cond, env)) {
        const bodyStart = raw.endsWith("{") ? i + 1 : (lines[i + 1]?.trim().startsWith("{") ? i + 2 : i + 1);
        const bodyEnd = depth > 0 ? blockEnd - 1 : blockEnd;
        executeCBlock(lines, bodyStart, bodyEnd, env, outputs);
      }
      i = blockEnd;
      continue;
    }

    const ifHeader = raw.match(/^if\s*\(([^\)]*)\)\s*(\{?)$/);
    if (ifHeader) {
      const branches = [];
      let curCond = ifHeader[1].trim();
      let curIdx = i;

      while (curIdx < endIdx) {
        const curLine = lines[curIdx].trim();
        let depth = curLine.includes("{") ? (curLine.match(/\{/g) || []).length - (curLine.match(/\}/g) || []).length : 0;
        const bodyStart = curIdx + 1;
        let bodyEnd = bodyStart;
        if (depth > 0) {
          while (bodyEnd < endIdx && depth > 0) {
            const t = lines[bodyEnd].trim();
            depth += (t.match(/\{/g) || []).length - (t.match(/\}/g) || []).length;
            bodyEnd++;
          }
          branches.push({ cond: curCond, start: bodyStart, end: bodyEnd - 1 });
          curIdx = bodyEnd;
        } else {
          branches.push({ cond: curCond, start: curIdx, end: curIdx + 1 });
          curIdx += 1;
        }

        const nextLine = (lines[curIdx] || "").trim();
        const elseIfMatch = nextLine.match(/^\}?\s*else\s+if\s*\(([^\)]*)\)\s*\{?$/);
        const elseMatch = nextLine.match(/^\}?\s*else\s*\{?$/);
        if (elseIfMatch) {
          curCond = elseIfMatch[1].trim();
          continue;
        }
        if (elseMatch) {
          curIdx += 1;
          let eDepth = nextLine.includes("{") ? 1 : 0;
          const eStart = curIdx;
          let eEnd = eStart;
          while (eEnd < endIdx && eDepth > 0) {
            const t = lines[eEnd].trim();
            eDepth += (t.match(/\{/g) || []).length - (t.match(/\}/g) || []).length;
            eEnd++;
          }
          branches.push({ cond: "1", start: eStart, end: eDepth > 0 ? eEnd - 1 : eEnd });
          curIdx = eEnd;
        }
        break;
      }

      for (const br of branches) {
        if (evalArithmeticExpr(br.cond, env)) {
          executeCBlock(lines, br.start, br.end, env, outputs);
          break;
        }
      }
      i = curIdx;
      continue;
    }

    const arrDecl = raw.match(/^(?:int|double|float|char|long\s+int|long\s+double)\s+([a-zA-Z_]\w*)\s*\[\s*(\d*)\s*\]\s*(?:=\s*\{([^\}]*)\})?\s*;$/);
    if (arrDecl) {
      const name = arrDecl[1];
      const vals = arrDecl[3]
        ? arrDecl[3].split(",").map(v => Number(evalArithmeticExpr(v, env)) || 0)
        : [];
      env.arrays[name] = vals;
      env.types[name] = "int";
      i++;
      continue;
    }

    const ptrDecl = raw.match(/^(?:int|double|float|char|long\s+int|long\s+double)\s*\*\s*([a-zA-Z_]\w*)\s*(?:=\s*([^;]+))?;$/);
    if (ptrDecl) {
      const name = ptrDecl[1];
      const rhs = (ptrDecl[2] || "").trim();
      if (rhs.startsWith("&")) env.pointers[name] = { target: rhs.slice(1).trim(), offset: 0 };
      else if (rhs in env.arrays) env.pointers[name] = { target: rhs, offset: 0 };
      i++;
      continue;
    }

    const declMatch = raw.match(/^(long\s+double|long\s+int|int|double|float|char|size_t)\s+([^;]+);$/);
    if (declMatch) {
      const type = declMatch[1];
      const parts = declMatch[2].split(",");
      for (const part of parts) {
        const p = part.trim();
        const eqIdx = p.indexOf("=");
        if (eqIdx === -1) {
          env.vars[p] = 0;
          env.types[p] = type;
        } else {
          const name = p.slice(0, eqIdx).trim();
          const rhs = p.slice(eqIdx + 1).trim().replace(/([0-9.])[fF]\b/g, "$1");
          if (type === "char" && /^'(.*)'$/.test(rhs)) {
            env.vars[name] = rhs.slice(1, -1).charCodeAt(0) || 0;
          } else {
            const val = Number(evalArithmeticExpr(rhs, env)) || 0;
            const isInt = type === "int" || type === "long int";
            env.vars[name] = isInt ? Math.trunc(val) : val;
          }
          env.types[name] = type;
        }
      }
      i++;
      continue;
    }

    const incMatch = raw.match(/^([a-zA-Z_]\w*)(\+\+|--);?$/);
    if (incMatch) {
      const name = incMatch[1];
      const cur = Number(env.vars[name] ?? 0);
      env.vars[name] = incMatch[2] === "++" ? cur + 1 : cur - 1;
      i++;
      continue;
    }

    const compMatch = raw.match(/^([a-zA-Z_]\w*)\s*(\+=|-=|\*=|\/=|%=|\^=|&=|\|=)\s*([^;]+);$/);
    if (compMatch) {
      const name = compMatch[1];
      const cur = Number(env.vars[name] ?? 0);
      const val = Number(evalArithmeticExpr(compMatch[3], env)) || 0;
      const isInt = env.types[name] === "int" || env.types[name] === "long int";
      if (compMatch[2] === "+=") env.vars[name] = cur + val;
      if (compMatch[2] === "-=") env.vars[name] = cur - val;
      if (compMatch[2] === "*=") env.vars[name] = cur * val;
      if (compMatch[2] === "/=") env.vars[name] = val !== 0 ? (isInt ? Math.trunc(cur / val) : cur / val) : 0;
      if (compMatch[2] === "%=") env.vars[name] = val !== 0 ? Math.trunc(cur) % Math.trunc(val) : 0;
      if (compMatch[2] === "^=") env.vars[name] = Math.trunc(cur) ^ Math.trunc(val);
      if (compMatch[2] === "&=") env.vars[name] = Math.trunc(cur) & Math.trunc(val);
      if (compMatch[2] === "|=") env.vars[name] = Math.trunc(cur) | Math.trunc(val);
      i++;
      continue;
    }

    const assignMatch = raw.match(/^([a-zA-Z_]\w*)\s*=\s*([^;]+);$/);
    if (assignMatch) {
      const name = assignMatch[1];
      const val = Number(evalArithmeticExpr(assignMatch[2], env)) || 0;
      const isInt = env.types[name] === "int" || env.types[name] === "long int";
      env.vars[name] = isInt ? Math.trunc(val) : val;
      i++;
      continue;
    }

    const printfMatch = raw.match(/printf\s*\(\s*"([^"]*)"(?:\s*,\s*([\s\S]*?))?\s*\)\s*;?$/);
    if (printfMatch) {
      outputs.push(formatPrintf(printfMatch[1], printfMatch[2] || "", env));
      i++;
      continue;
    }

    i++;
  }
}

function simulateCProgram(code) {
  const src = String(code || "");
  const warnings = [];
  if (!/\bmain\s*\(/.test(src)) {
    warnings.push("Զգուշացում․ main() ֆունկցիա չի հայտնաբերվել։");
  }

  const cleanSrc = stripCComments(src);
  const env = { vars: {}, types: {}, arrays: {}, pointers: {}, strings: {} };
  const outputs = [];
  const lines = cleanSrc.split(/\r?\n/);

  executeCBlock(lines, 0, lines.length, env, outputs);

  return {
    output: outputs.length ? outputs.join("") : "Կոդում printf() կանչ չի հայտնաբերվել։",
    warnings
  };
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
    <div class="section-sub">C լեզվի խմբագրիչ</div>
    <h1 class="section-title">C կոդի փորձադաշտ</h1>
    <div class="preset-row" id="c-presets">
      <button class="preset-btn" type="button" data-preset="basics">Հիմունքներ</button>
      <button class="preset-btn" type="button" data-preset="conditions">if / else</button>
      <button class="preset-btn" type="button" data-preset="loops">for / while</button>
      <button class="preset-btn" type="button" data-preset="arraysPointers">Զանգված և ցուցիչ</button>
    </div>
    <textarea id="c-editor" class="code-editor">${escapeHtml(playgroundCode)}</textarea>
    <div class="task-actions">
      <button class="primary-btn" type="button" id="run-c-btn">▶ Գործարկել</button>
      <button class="secondary-btn" type="button" id="clear-c-btn">Մաքրել ելքը</button>
    </div>
    <div class="output-panel">
      <div class="output-panel-header">
        <span>ԵԼՔ (STDOUT)</span>
        <span id="c-status-label">Պատրաստ է</span>
      </div>
      ${playgroundWarnings.length ? `<div class="status-banner warn" style="margin-bottom:10px;">${escapeHtml(playgroundWarnings.join(" "))}</div>` : ""}
      <pre id="c-output">${escapeHtml(playgroundOutput)}</pre>
    </div>
  `;

  const editor = document.getElementById("c-editor");
  const runBtn = document.getElementById("run-c-btn");
  const clearBtn = document.getElementById("clear-c-btn");
  const presets = document.getElementById("c-presets");

  editor?.addEventListener("input", () => {
    playgroundCode = editor.value;
  });

  runBtn?.addEventListener("click", () => {
    const code = editor ? editor.value : playgroundCode;
    playgroundCode = code;
    const res = simulateCProgram(code);
    playgroundOutput = res.output;
    playgroundWarnings = res.warnings;
    renderPlayground();
  });

  clearBtn?.addEventListener("click", () => {
    playgroundOutput = "Սպասում է գործարկմանը…";
    playgroundWarnings = [];
    renderPlayground();
  });

  presets?.addEventListener("click", e => {
    const btn = e.target.closest(".preset-btn");
    if (!btn) return;
    const key = btn.dataset.preset;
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
  const app = document.querySelector(".app");
  const topHeader = document.getElementById("top-header");
  const bottomNav = document.getElementById("bottom-nav");
  if (app) app.classList.toggle("reader-mode", isReader);
  if (topHeader) topHeader.classList.toggle("hidden", isReader);
  if (bottomNav) bottomNav.classList.toggle("hidden", isReader);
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
  setChromeMode(false);
  currentView = "chapters";
  setActiveNav("chapters");
  const container = document.getElementById("view-container");
  if (!container) return;

  container.innerHTML = `
    <div class="section-sub">Բոլոր գլուխները</div>
    <h1 class="section-title">C հիմունքներ</h1>
    ${course.map(ch => {
      const pct = getChapterPercent(ch);
      return `
        <div class="chapter-card ${ch.id === activeChapterId ? "active" : ""}" data-chapter-id="${ch.id}">
          <div class="chapter-title">#${ch.id} ${ch.title}</div>
          <div class="ring" style="--pct: ${pct}%"><span>${pct}%</span></div>
        </div>
      `;
    }).join("")}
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
  currentView = "lessons";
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
              ${isExpanded ? `<button class="lesson-cta" type="button" data-open-lesson="${i}">${lesson.type === "quiz" ? "Սկսել թեստը" : "Բացել դասը"}</button>` : ""}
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
      const key = circle.dataset.toggleKey;
      completed[key] = !completed[key];
      safeSaveJson("c_learn_done", completed);
      renderLessons();
    });
  });

  container.querySelectorAll("[data-open-lesson]").forEach(btn => {
    btn.addEventListener("click", e => {
      e.stopPropagation();
      openLessonReader(ch.id, Number(btn.dataset.openLesson), 0);
    });
  });

  updateTotalProgress();
}

function openLessonReader(chapterId, lessonIdx, stepIdx = 0) {
  currentView = "reader";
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
        <div class="step-progress-bar">
          ${lesson.steps.map((_, i) => `<div class="step-segment ${i <= stepIdx ? "filled" : ""}"></div>`).join("")}
        </div>
        <div class="step-content">
          <h1 class="step-title">${step.title}</h1>
          ${step.html}
        </div>
        <div class="step-footer">
          <div class="footer-icons">
            <button class="icon-btn" type="button" id="reader-close-btn">✕</button>
            <button class="icon-btn" type="button" id="reader-prev-btn" ${stepIdx === 0 ? 'disabled style="opacity:0.35;"' : ""}>←</button>
          </div>
          <button class="next-btn ${isLast ? "finish" : ""}" type="button" id="reader-next-btn">
            ${isLast ? "Ավարտել" : "Հաջորդը"}
          </button>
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
  if (lesson.type === "quiz") {
    container.innerHTML = `
      <div class="top-bar-actions"><button class="back-btn" type="button" id="quiz-back-btn">← Գլուխ ${ch.id}</button></div>
      <h1 class="section-title">${lesson.title}</h1>
      <div class="lesson-card">
        <p class="lesson-text">${lesson.question}</p>
        ${lesson.options.map((opt, idx) => `<button class="quiz-option" type="button" data-opt-idx="${idx}">${opt}</button>`).join("")}
        <div id="quiz-feedback"></div>
      </div>
    `;
    document.getElementById("quiz-back-btn")?.addEventListener("click", renderLessons);
    container.querySelectorAll(".quiz-option").forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.optIdx);
        const feedback = document.getElementById("quiz-feedback");
        container.querySelectorAll(".quiz-option").forEach((b, i) => {
          b.classList.remove("correct", "wrong");
          if (i === lesson.answerIndex) b.classList.add("correct");
          else if (i === idx) b.classList.add("wrong");
        });
        if (idx === lesson.answerIndex) {
          completed[`${chapterId}-${lessonIdx}`] = true;
          safeSaveJson("c_learn_done", completed);
          updateTotalProgress();
          if (feedback) feedback.innerHTML = `<div class="feedback-box">${lesson.explanation}</div>`;
        } else if (feedback) {
          feedback.innerHTML = `<div class="feedback-box">Տարբերակը սխալ է։ Փորձեք ևս մեկ անգամ։</div>`;
        }
      });
    });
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
    playgroundWarnings = [];
    playgroundOutput = "Սպասում է գործարկմանը…";
    renderPlayground();
  });
  document.getElementById("mark-done-btn")?.addEventListener("click", () => {
    completed[`${chapterId}-${lessonIdx}`] = true;
    safeSaveJson("c_learn_done", completed);
    updateTotalProgress();
    if (lessonIdx + 1 < ch.lessons.length) openLessonReader(chapterId, lessonIdx + 1);
    else renderLessons();
  });
}

function getCurrentPracticeIndex() {
  const firstUnsolved = practiceTasks.findIndex(t => !practiceDone[t.id]);
  return firstUnsolved !== -1 ? firstUnsolved : practiceTasks.length - 1;
}

function renderPractice(customCode = null) {
  setChromeMode(false);
  currentView = "practice";
  setActiveNav("practice");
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
    <div class="task-stepper">
      ${practiceTasks.map((t, i) => `<div class="task-step-pill ${practiceDone[t.id] ? "done" : i === idx ? "current" : ""}"></div>`).join("")}
    </div>
    <div class="lesson-card ${isSolved ? "completed-task" : ""}">
      <div class="task-header">
        <div class="chapter-title">${task.title}</div>
        <span class="task-badge ${isSolved ? "done" : ""}">${isSolved ? "✓ Լուծված" : task.level}</span>
      </div>
      <p class="lesson-text" style="margin-top:6px;">${task.description}</p>
      <textarea id="practice-editor" class="code-editor">${escapeHtml(codeValue)}</textarea>
      <div class="task-actions">
        <button class="primary-btn" type="button" id="practice-check-btn">▶ Գործարկել և ստուգել</button>
        <button class="secondary-btn" type="button" id="practice-hint-btn">Հուշում</button>
        <button class="secondary-btn" type="button" id="practice-reset-btn">Վերականգնել</button>
      </div>
      ${practiceStatus ? `
        <div class="status-banner ${practiceStatus.ok ? "ok" : "warn"}">${escapeHtml(practiceStatus.message)}</div>
        <div class="code-box" style="margin-top:10px;margin-bottom:0;">${escapeHtml(practiceStatus.output)}</div>
        ${practiceStatus.ok && hasNext ? `<button class="next-task-btn" type="button" id="practice-next-btn">Հաջորդ առաջադրանքը →</button>` : ""}
      ` : ""}
    </div>
  `;

  document.getElementById("practice-check-btn")?.addEventListener("click", () => {
    const editor = document.getElementById("practice-editor");
    if (!editor) return;
    const actual = simulateCOutput(editor.value);
    if (actual === task.expectedOutput) {
      practiceDone[task.id] = true;
      safeSaveJson("c_learn_practice_done", practiceDone);
      practiceStatus = { ok: true, output: actual, message: "Գերազանց է։ Առաջադրանքը ճիշտ է կատարվել։" };
    } else {
      practiceStatus = { ok: false, output: actual, message: `Ելքը չի համընկնում։ Ակնկալվում էր՝ «${task.expectedOutput}»։` };
    }
    renderPractice(editor.value);
  });

  document.getElementById("practice-hint-btn")?.addEventListener("click", () => {
    const editor = document.getElementById("practice-editor");
    practiceStatus = { ok: false, output: editor ? simulateCOutput(editor.value) : "", message: `Հուշում․ ${task.hint}` };
    renderPractice(editor ? editor.value : task.starterCode);
  });

  document.getElementById("practice-reset-btn")?.addEventListener("click", () => {
    practiceStatus = null;
    renderPractice(task.starterCode);
  });

  document.getElementById("practice-next-btn")?.addEventListener("click", () => {
    practiceStatus = null;
    if (activeTaskIndex + 1 < practiceTasks.length) activeTaskIndex += 1;
    renderPractice();
  });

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
