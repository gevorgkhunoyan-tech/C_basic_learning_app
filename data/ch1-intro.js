window.COURSE_DATA = window.COURSE_DATA || {};

window.COURSE_DATA.ch1 = {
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
            <p class="step-text">Բարի գալուստ C ծրագրավորման այս ինտերակտիվ դասընթաց։</p>
            <p class="step-text">Այս դասընթացը քայլ առ քայլ ընդգրկում է C ծրագրավորման բոլոր հիմունքները։ Ավարտին դուք ազատ ու վստահ կկարողանաք ծրագրավորել C լեզվով։</p>
            <p class="step-text">Նախքան սկսելը, կա մի կարևոր խորհուրդ։ Ծրագրավորման մեջ առաջադիմելու միակ ճանապարհը կոդ գրելն է։</p>
            <p class="step-text">Ուսուցումն ավելի արդյունավետ և հաճելի դարձնելու համար մենք ներառել ենք ներկառուցված C խմբագրիչ, որը թույլ է տալիս գրել և գործարկել կոդը հենց հավելվածի ներսում։</p>
            <p class="step-text">Հաջորդ քայլում մենք կգրենք մեր առաջին ծրագիրը կոդի խմբագրիչում։</p>
          `
        },
        {
          title: "«Բարև, աշխարհ!» ծրագիրը",
          html: `
            <p class="step-text">Եկեք գրենք մեր առաջին C ծրագիրը։ Մենք կգրենք «Hello, World!» անունով ծրագիր։ Դա պարզ ծրագիր է, որը էկրանին ցուցադրում է <code>"Hello, World!"</code>։</p>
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
            <p class="step-text">Սեղմեք <strong>Փորձիր ինքդ</strong> կոճակը՝ կոդը գործարկելու համար։ Ելքը պետք է լինի․</p>
            <div class="output-box" id="output-hello">Hello, World!</div>
            <p class="step-text">Եթե ստացաք այս ելքը, շնորհավորում ենք, որովհետև դուք արդեն գործարկել եք ձեր առաջին ծրագիրը։</p>
            <p class="step-text">Հաջորդ քայլում համառոտ կտեսնենք, թե ինչպես է աշխատում այս ծրագիրը։</p>
          `
        },
        {
          title: "Ծրագրի աշխատանքը",
          html: `
            <p class="step-text"><strong>Նշում․</strong> Եթե այս էջում ամեն ինչ միանգամից պարզ չլինի, ոչինչ․ այս թեմաներին մանրամասն կանդրադառնանք առաջիկա դասերում։</p>
            <p class="step-text">Ստորև ներկայացված են «Hello, World!» ծրագրի տարբեր բաժինները։</p>
            <h2 class="step-subheading">1. <code>main()</code> ֆունկցիա</h2>
            <div class="light-code-card"><pre>int main() {
    ... .. ...
}</pre></div>
            <p class="step-text">Վավեր C ծրագիրը պարտադիր պետք է ներառի <code>main()</code> ֆունկցիան։ C կոմպիլյատորը կոդի կատարումը սկսում է հենց այս ֆունկցիայից։</p>
            <p class="step-text"><strong>Նշում․</strong> Կոմպիլյատորը հատուկ ծրագիր է, որը մեր կոդը վերածում է մեքենայական կոդի (կոդ, որը հասկանում է համակարգիչը)։</p>
            <h2 class="step-subheading">2. <code>printf()</code> ֆունկցիա</h2>
            <div class="light-code-card"><pre>printf("Hello, World!");</pre></div>
            <p class="step-text"><code>main()</code> ֆունկցիայի ներսում գտնվում է <code>printf()</code> ֆունկցիան։ Այս ֆունկցիան էկրանին ցուցադրում է չակերտների ներսում գրված տեքստը։</p>
            <p class="step-text">Որպեսզի <code>printf()</code>-ն աշխատի, ծրագրում պետք է օգտագործենք <code>#include &lt;stdio.h&gt;</code>։</p>
            <h2 class="step-subheading">3. <code>return 0;</code></h2>
            <div class="light-code-card"><pre>return 0;</pre></div>
            <p class="step-text">Ծրագիրն ավարտվում է այս հրահանգով։</p>
          `
        },
        {
          title: "Ի՞նչ հիշել այս պահին",
          html: `
            <p class="step-text">Այստեղ կտեսնենք այն նվազագույնը, ինչ պետք է հասկանալ այս փուլում՝ դասընթացով առաջ շարժվելու համար։</p>
            <p class="step-text">Այս պահին պարզապես պետք է հիշել, որ մեր գրելիք յուրաքանչյուր C ծրագիր ունենալու է այս ձևաչափը։</p>
            <div class="light-code-card"><pre>#include &lt;stdio.h&gt;

int main() {
    // այստեղ կգրենք կոդը:
    return 0;
}</pre></div>
            <h2 class="step-subheading">Հիշելու կետեր</h2>
            <ul class="step-list">
              <li>C կոմպիլյատորը կոդը սկսում է գործարկել <code>main()</code> ֆունկցիայից։</li>
              <li>Մեր կոդը կգրենք բացվող ձևավոր փակագծից (<code>{</code>) հետո։</li>
              <li>Ծրագիրն ավարտվում է, երբ հասնում է <code>return 0;</code>-ին։</li>
            </ul>
            <p class="step-text">Այժմ, երբ գիտենք C ծրագրի նվազագույն կառուցվածքը, կսկսենք սովորել C ծրագրավորման հիմնարար հասկացությունները։</p>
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
            <p class="step-text">Այս դասում մենք կսովորենք երկու հասկացություն՝ հաստատուն արժեքներ (literals) և փոփոխականներ (variables)։</p>
            <h2 class="step-subheading">Հաստատուն արժեքներ (Literals)</h2>
            <p class="step-text">Հաստատուն արժեքները ֆիքսված արժեքներ են, որոնք կարող ենք օգտագործել անմիջապես մեր ծրագրում։ Օրինակ՝ <code>5</code>, <code>-12.5</code>, <code>'c'</code> և այլն։</p>
            <h2 class="step-subheading">Փոփոխականներ (Variables)</h2>
            <p class="step-text">Փոփոխականները թույլ են տալիս պահպանել այդ հաստատուն արժեքները, որպեսզի կարողանանք օգտագործել դրանք հետագայում։</p>
            <p class="step-text">Հաջորդ քայլում կսովորենք այն տարբեր արժեքների (լիտերալների) տիպերը, որոնք կարող ենք օգտագործել անմիջապես մեր C ծրագրում։</p>
          `
        },
        {
          title: "Հաստատուն արժեքների տարբեր տիպեր",
          html: `
            <p class="step-text">Այս պահին կդիտարկենք երեք տիպի լիտերալներ․</p>
            <ol class="step-list">
              <li><strong>Ամբողջ թվային լիտերալներ (Integer Literals)</strong> — թվեր առանց տասնորդական մասի։ Օրինակ՝ <code>4</code>, <code>-6</code>, <code>0</code>, <code>136</code> և այլն։</li>
              <li><strong>Լողացող ստորակետով լիտերալներ (Floating-point Literals)</strong> — թվեր, որոնք ունեն տասնորդական մաս։ Օրինակ՝ <code>4.5</code>, <code>-5.76</code>, <code>2.0</code> և այլն։</li>
              <li><strong>Սիմվոլային լիտերալներ (Character Literals)</strong> — մեկ սիմվոլ։ Դրանք գրվում են միակի չակերտների մեջ։ Օրինակ՝ <code>'a'</code>, <code>'}'</code>, <code>'F'</code>, <code>'+'</code> և այլն։</li>
            </ol>
            <p class="step-text">Մենք կարող ենք օգտագործել այս լիտերալները անմիջապես մեր ծրագրում։</p>
            <p class="step-text">Այժմ, երբ գիտենք՝ ինչ են լիտերալները, հաջորդ քայլում կսովորենք դրանք պահպանել։</p>
          `
        },
        {
          title: "Փոփոխականներ",
          html: `
            <p class="step-text">Յուրաքանչյուր ծրագրավորման լեզու ունի <strong>փոփոխականներ (variables)</strong> կոչվող հասկացություն, որը թույլ է տալիս պահպանել տվյալներ, ինչպիսիք են ամբողջ թվերը և սիմվոլները։</p>
            <p class="step-text">Պահպանման տիրույթը նշելու համար յուրաքանչյուր փոփոխական ստանում է եզակի անուն։ Օրինակ՝</p>
            <div class="light-code-card"><pre>int age;</pre></div>
            <p class="step-text">Այստեղ մենք ստեղծել ենք <code>age</code> անունով փոփոխական։ Այս փոփոխականը կարող է պահել միայն ամբողջ թվային արժեքներ։ Մենք դա գիտենք, որովհետև հայտարարելու համար օգտագործել ենք <code>int</code>։</p>
            <p class="step-text"><strong>Նշում․</strong> Փոփոխականի անունից հետո կիսակետը (<code>;</code>) պարտադիր է։ Այն ցույց է տալիս հրահանգի ավարտը։</p>
            <p class="step-text">Հաջորդ քայլում կտեսնենք, թե ինչպես կարելի է սահմանել փոփոխական, որը կարող է պահել տասնորդական թվեր։</p>
          `
        },
        {
          title: "double փոփոխականի ստեղծում",
          html: `
            <p class="step-text">Տասնորդական թվեր պահող փոփոխական ստեղծելու համար կարող ենք օգտագործել <code>double</code>։ Օրինակ՝</p>
            <div class="light-code-card"><pre>double salary;</pre></div>
            <p class="step-text">Այստեղ <code>salary</code>-ն փոփոխական է, որը կարող է պահել միայն լողացող ստորակետով թվեր (տասնորդական թվեր)։</p>
            <p class="step-text">C ծրագրավորման մեջ յուրաքանչյուր փոփոխական պետք է ունենա տիպ, որը ցույց է տալիս՝ ինչ տեսակի տվյալ կարող է պահել։ Այս դասում կաշխատենք միայն <code>int</code> և <code>double</code> տիպի փոփոխականների հետ։</p>
            <p class="step-text">Մյուս տվյալների տիպերին մանրամասն կծանոթանանք հաջորդ դասում։</p>
            <p class="step-text">Հաջորդ քայլում կտեսնենք, թե ինչպես կարելի է արժեքներ պահել փոփոխականներում։</p>
          `
        },
        {
          title: "Արժեքների վերագրում փոփոխականներին",
          html: `
            <p class="step-text">Փոփոխականը հայտարարելուց հետո ահա թե ինչպես կարող ենք նրան արժեք վերագրել․</p>
            <div class="light-code-card"><pre>int age;
age = 25;</pre></div>
            <p class="step-text">Այստեղ՝</p>
            <ul class="step-list">
              <li><code>int age;</code> — ստեղծում է <code>age</code> փոփոխական՝ <code>int</code> տիպի։ Այս փոփոխականը կարող է պահել միայն ամբողջ թվային արժեքներ։</li>
              <li><code>age = 25;</code> — <code>25</code>-ը վերագրում է <code>age</code> փոփոխականին։ Մենք օգտագործում ենք <code>=</code> օպերատորը՝ աջ կողմի արժեքը ձախ կողմի փոփոխականին վերագրելու համար։</li>
            </ul>
            <h2 class="step-subheading">Արժեքի վերագրում հայտարարման պահին</h2>
            <p class="step-text">Կարող ենք նաև արժեք վերագրել փոփոխականին հենց հայտարարման ժամանակ։ Օրինակ՝</p>
            <div class="light-code-card"><pre>int age = 25;</pre></div>
            <p class="step-text">Հաջորդ քայլում կտեսնենք, թե ինչպես կարելի է փոխել փոփոխականում պահված արժեքը։</p>
          `
        },
        {
          title: "Փոփոխականի արժեքի փոփոխում",
          html: `
            <p class="step-text">Ինչպես հուշում է անունը՝ փոփոխական (variable), մենք կարող ենք փոխել փոփոխականում պահված արժեքը։ Օրինակ՝</p>
            <div class="light-code-card"><pre>int age = 18;
age = 25;</pre></div>
            <p class="step-text">Սկզբում փոփոխականում պահվել է <code>18</code>-ը։</p>
            <div class="light-code-card"><pre>int age = 18;</pre></div>
            <p class="step-text">Այնուհետև դրա արժեքը փոխվել է <code>25</code>-ի՝ օգտագործելով</p>
            <div class="light-code-card"><pre>age = 25;</pre></div>
            <p class="step-text"><strong>Նշում․</strong> Երբ փոխում ենք փոփոխականի արժեքը, արժեքի և փոփոխականի տիպերը պետք է համընկնեն։ Օրինակ՝ <code>age</code>-ը <code>int</code> տիպի փոփոխական է, մենք չենք կարող նրանում պահել տասնորդական թվեր։</p>
            <p class="step-text">Հաջորդ քայլում կտպենք փոփոխականներում պահված արժեքները։</p>
          `
        },
        {
          title: "Փոփոխականների տպում",
          html: `
            <p class="step-text">Գործարկեք ստորև բերված ծրագիրը՝ զգալու համար, թե ինչպես են օգտագործվում փոփոխականները C ծրագրում։</p>
            <div class="light-code-card">
              <pre id="pre-print-vars">#include &lt;stdio.h&gt;

int main() {
    int age = 18;
    printf("age (before): %d\\n", age);

    age = 25;
    printf("age (after): %d", age);

    return 0;
}</pre>
              <textarea id="editor-print-vars" class="inline-editor" style="display:none;">#include &lt;stdio.h&gt;

int main() {
    int age = 18;
    printf("age (before): %d\\n", age);

    age = 25;
    printf("age (after): %d", age);

    return 0;
}</textarea>
              <div class="try-row">
                <button class="try-btn" type="button" data-inline-try="print-vars">Փորձիր ինքդ</button>
                <button class="try-btn run" type="button" data-inline-run="print-vars" style="display:none;">▶ Գործարկել</button>
              </div>
            </div>
            <h2 class="step-subheading">Ելք (Output)</h2>
            <div class="output-box" id="output-print-vars">age (before): 18
age (after): 25</div>
            <p class="step-text"><strong>Նշում․</strong> Փոփոխականների տպման թեմային մանրամասն կանդրադառնանք առաջիկա դասերում։</p>
            <p class="step-text">Հաջորդ քայլում կսովորենք միաժամանակ մի քանի փոփոխական հայտարարել մեկ հրահանգով։</p>
          `
        },
        {
          title: "Միաժամանակ մի քանի փոփոխականի հայտարարում",
          html: `
            <p class="step-text">Կարող ենք միաժամանակ հայտարարել մի քանի փոփոխական՝ բաժանելով դրանք ստորակետներով։</p>
            <h2 class="step-subheading">Օրինակ 1</h2>
            <div class="light-code-card"><pre>int number1, number2;</pre></div>
            <p class="step-text">Այստեղ հայտարարել ենք երկու փոփոխական՝ <code>number1</code> և <code>number2</code>։</p>
            <h2 class="step-subheading">Օրինակ 2</h2>
            <div class="light-code-card"><pre>double tax, salary = 4567.9;</pre></div>
            <p class="step-text">Այստեղ ստեղծել ենք երկու փոփոխական՝ <code>tax</code> և <code>salary</code>, և <code>4567.9</code>-ը վերագրել ենք <code>salary</code> փոփոխականին։</p>
            <p class="step-text">Հաջորդ քայլում կդիտարկենք փոփոխականների անվանման կանոնները։</p>
          `
        },
        {
          title: "Փոփոխականի անվանման կանոններ",
          html: `
            <ul class="step-list">
              <li>Փոփոխականի անունը (իդենտիֆիկատորը) բաղկացած է տառերից, թվերից և ընդգծման նշանից (<code>_</code>)։</li>
              <li>Փոփոխականի առաջին նշանը պետք է լինի տառ կամ ընդգծման նշան։</li>
              <li>Կան որոշակի պահուստային բառեր (keywords), որոնք չեն կարող օգտագործվել որպես փոփոխականի անուններ։ Օրինակ՝ <code>int</code>, <code>double</code>, <code>if</code> և այլն, քանի որ դրանք C լեզվի շարահյուսության մաս են։</li>
            </ul>
            <p class="step-text"><strong>Խորհուրդ․</strong> Միշտ աշխատեք տալ իմաստալից անուններ։ Դա հեշտացնում է կոդի գրումն ու ընթերցումը։ Օրինակ՝ <code>firstName</code>-ն ավելի լավ անուն է, քան <code>fn</code>-ը։</p>
            <p class="step-text">C ծրագրավորման մեջ յուրաքանչյուր փոփոխական պետք է ունենա հստակ տիպ, ինչպես <code>int</code>-ը և <code>double</code>-ը։ Հաջորդ դասում մանրամասն կսովորենք այդ տվյալների տիպերը։</p>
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
            <p class="step-text">Տվյալների տիպերը որոշում են փոփոխականների հետ կապված տվյալների <strong>տեսակը</strong> և <strong>չափը</strong>։ <code>int</code> տիպը՝</p>
            <ul class="step-list">
              <li>կարող է պահել միայն ամբողջ թվեր,</li>
              <li>չափը սովորաբար 4 բայթ է։</li>
            </ul>
            <p class="step-text">Հաջորդ քայլում մանրամասն կսովորենք <code>int</code>-ի և մյուս տվյալների տիպերի մասին։</p>
          `
        },
        {
          title: "Տվյալների տիպ․ int",
          html: `
            <ul class="step-list">
              <li><code>int</code> փոփոխականները կարող են պահել միայն ամբողջ թվեր։</li>
              <li><code>int</code> փոփոխականի չափը սովորաբար 4 բայթ է (32 բիթ)։</li>
              <li>Սա նշանակում է, որ այն կարող է ընդունել 2^32 տարբեր ամբողջ արժեքներ՝ <code>-2147483648</code>-ից մինչև <code>2147483647</code>։</li>
            </ul>
            <h2 class="step-subheading">Օրինակ</h2>
            <div class="light-code-card"><pre>int age, user_id = 45;</pre></div>
            <p class="step-text">Այստեղ <code>age</code>-ը և <code>user_id</code>-ն <code>int</code> տիպի փոփոխականներ են, և <code>45</code>-ը վերագրել ենք <code>user_id</code> փոփոխականին։</p>
          `
        },
        {
          title: "Տվյալների տիպ․ float և double",
          html: `
            <ul class="step-list">
              <li>Ե՛վ <code>float</code>, և՛ <code>double</code> փոփոխականները կարող են պահել լողացող ստորակետով թվեր (տասնորդական թվեր)։</li>
              <li><code>double</code> փոփոխականի չափը 8 բայթ է, իսկ <code>float</code> փոփոխականի չափը՝ 4 բայթ։</li>
              <li>Սա նշանակում է, որ <code>double</code> փոփոխականները կարող են պահել թվեր՝ ավելի բարձր ճշգրտությամբ։</li>
            </ul>
            <h2 class="step-subheading">Օրինակ</h2>
            <div class="light-code-card"><pre>double number1 = 45.67;
float number2 = 45.67f;</pre></div>
            <p class="step-text">Այստեղ երկու փոփոխականներն էլ՝ <code>number1</code>-ը և <code>number2</code>-ը, ունեն նույն <code>45.67</code> արժեքը։ Սակայն նշելու համար, որ <code>45.67</code>-ը <code>float</code> արժեք է, վերջում պետք է օգտագործել <code>f</code> կամ <code>F</code>, օրինակ՝ <code>45.67f</code>։</p>
            <p class="step-text"><strong>Նշում․</strong> Եթե չունեք հատուկ պահանջ, տասնորդական թվեր ստեղծելու համար միշտ օգտագործեք <code>double</code>։</p>
            <h2 class="step-subheading">Էքսպոնենցիալ թվեր (Exponential Numbers)</h2>
            <p class="step-text"><code>double</code> տվյալների տիպը կարող է օգտագործվել նաև էքսպոնենցիալ թվեր պահելու համար։ Օրինակ՝</p>
            <div class="light-code-card"><pre>double factor = 22.44e6;</pre></div>
            <p class="step-text">Այստեղ <code>22.44e6</code>-ը համարժեք է <code>22.44 * 10^6</code>-ին։</p>
          `
        },
        {
          title: "Տվյալների տիպ․ char",
          html: `
            <ul class="step-list">
              <li><code>char</code> տիպի փոփոխականները օգտագործվում են սիմվոլների համար։</li>
              <li>Դրա չափը 1 բայթ է։</li>
            </ul>
            <h2 class="step-subheading">Օրինակ</h2>
            <div class="light-code-card"><pre>char letter = 'g';</pre></div>
            <p class="step-text"><strong>Նշում․</strong> Մեկ սիմվոլ ներկայացնելու համար այն դնում ենք միակի չակերտների մեջ։ Օրինակ՝ <code>'('</code>, <code>'h'</code>, <code>'8'</code> և այլն։</p>
          `
        },
        {
          title: "long բանալի բառ",
          html: `
            <p class="step-text">Եթե մեզ անհրաժեշտ է պահել մեծ թվեր, կարող ենք օգտագործել <code>long</code> բանալի բառը <code>int</code>-ից և <code>float</code>-ից առաջ։ Օրինակ՝</p>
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
            <p class="step-text">Ահա այս գլխում սովորած բոլոր տվյալների տիպերի ամփոփումը։</p>
            <table class="summary-table">
              <thead>
                <tr><th>Տիպ</th><th>Օգտագործվում է</th><th>Չափ</th></tr>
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
            <p class="step-text">Այժմ, երբ գիտենք արժեքների և փոփոխականների մասին, հաջորդ գլխում կսովորենք դրանք տպել։</p>
          `
        }
      ]
    },
    {
      title: "Մուտքագրում և ելքագրում",
      type: "steps",
      steps: [
        {
          title: "C Մուտք և ելք",
          html: `
            <p class="step-text">Ծրագրավորման մեջ տարածված խնդիր է օգտատիրոջից մուտք ստանալը և էկրանին ելք տպելը։</p>
            <p class="step-text">Այս դասում կսովորենք այս երկու ֆունկցիաները՝</p>
            <ul class="step-list">
              <li><code>printf()</code> — էկրանին ելք տպելու համար</li>
              <li><code>scanf()</code> — օգտատիրոջից մուտք ստանալու համար</li>
            </ul>
            <p class="step-text">Սկսենք <code>printf()</code> ֆունկցիայից։</p>
          `
        },
        {
          title: "printf() ֆունկցիա",
          html: `
            <p class="step-text">C լեզվում <code>printf()</code> ֆունկցիան ելքը ուղարկում է էկրանին։ Օրինակ՝</p>
            <div class="light-code-card">
              <pre id="pre-io-printf">#include &lt;stdio.h&gt;

int main() {
    printf("I love C programming");
    return 0;
}</pre>
              <textarea id="editor-io-printf" class="inline-editor" style="display:none;">#include &lt;stdio.h&gt;

int main() {
    printf("I love C programming");
    return 0;
}</textarea>
              <div class="try-row">
                <button class="try-btn" type="button" data-inline-try="io-printf">Փորձիր ինքդ</button>
                <button class="try-btn run" type="button" data-inline-run="io-printf" style="display:none;">▶ Գործարկել</button>
              </div>
            </div>
            <h2 class="step-subheading">Ելք (Output)</h2>
            <div class="output-box" id="output-io-printf">I love C programming</div>
            <p class="step-text">Ինչպես քննարկեցինք նախորդ դասում, C ծրագիրը սկսվում է <code>main()</code> ֆունկցիայից։ Ուշադրություն դարձրեք ներսի հրահանգին՝</p>
            <div class="light-code-card"><pre>printf("I love C programming");</pre></div>
            <p class="step-text"><code>printf()</code> ֆունկցիան ցուցադրում է չակերտների ներսում գրված բովանդակությունը։</p>
            <p class="step-text">Հաջորդ քայլում կսովորենք, թե ինչպես տպել նոր տող (enter) C ծրագրավորման մեջ։</p>
          `
        },
        {
          title: "Նոր տողի տպում (Print a Newline)",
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
            <h2 class="step-subheading">Ելք (Output)</h2>
            <div class="output-box" id="output-io-newline">First line
Second line
Third line</div>
            <p class="step-text">Ուշադրություն դարձրեք <code>\\n</code>-ի կիրառմանը <code>printf()</code>-ի ներսում։ Երբ C կոմպիլյատորը հանդիպում է <code>\\n</code>-ին, այն տպում է նոր տող։ Այդ պատճառով <code>Second line</code>-ը և <code>Third line</code>-ը տպվում են նոր տողերում։</p>
          `
        },
        {
          title: "Փոփոխականների տպում (int)",
          html: `
            <h2 class="step-subheading">Օրինակ․ Տպել int փոփոխական</h2>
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
            <h2 class="step-subheading">Ելք (Output)</h2>
            <div class="output-box" id="output-io-int">Number is 25</div>
            <p class="step-text">Այստեղ <code>printf()</code>-ը ցուցադրում է <code>"Number is %d"</code>, սակայն <code>%d</code>-ն փոխարինվում է <code>number</code> փոփոխականի արժեքով։</p>
            <p class="step-text">Հաջորդ քայլում ավելի մանրամասն կտեսնենք, թե ինչպես է աշխատում այս ծրագիրը։</p>
          `
        },
        {
          title: "int փոփոխականի տպման աշխատանքը",
          html: `
            <p class="step-text">Նախորդ էջում մենք օգտագործեցինք <code>%d</code>՝ <code>int</code> փոփոխական տպելու համար։</p>
            <div class="light-code-card"><pre>printf("Number is %d", number);</pre></div>
            <p class="step-text">Այս <code>%d</code>-ն հայտնի է որպես <strong>ֆորմատավորիչ (format specifier)</strong>։ Այն օգտագործվում է <code>int</code> փոփոխականներ տպելու համար։</p>
            <p class="step-text"><code>printf()</code> ֆունկցիան տպում է կրկնակի չակերտների ներսի տեքստը։ Եթե պետք է տպել փոփոխականներ, դրա ներսում պետք է տեղադրել ֆորմատավորիչներ, ինչպես <code>%d</code>-ն։</p>
            <p class="step-text"><strong>Նշում․</strong> <code>%d</code> ֆորմատավորիչը կարող է օգտագործվել միայն <code>int</code> փոփոխականներ տպելու համար։</p>
            <p class="step-text"><code>float</code> և <code>double</code> փոփոխականներ տպելու համար օգտագործում ենք համապատասխանաբար <code>%f</code> և <code>%lf</code>, որոնց կանդրադառնանք հաջորդ քայլում։</p>
          `
        },
        {
          title: "double և float փոփոխականների տպում",
          html: `
            <div class="light-code-card">
              <pre id="pre-io-float">#include &lt;stdio.h&gt;

int main() {
    double number1 = 25.34;
    float number2 = 45.0f;

    printf("number1: %lf", number1);
    printf("\\n");
    printf("number2: %f", number2);

    return 0;
}</pre>
              <textarea id="editor-io-float" class="inline-editor" style="display:none;">#include &lt;stdio.h&gt;

int main() {
    double number1 = 25.34;
    float number2 = 45.0f;

    printf("number1: %lf", number1);
    printf("\\n");
    printf("number2: %f", number2);

    return 0;
}</textarea>
              <div class="try-row">
                <button class="try-btn" type="button" data-inline-try="io-float">Փորձիր ինքդ</button>
                <button class="try-btn run" type="button" data-inline-run="io-float" style="display:none;">▶ Գործարկել</button>
              </div>
            </div>
            <h2 class="step-subheading">Ելք (Output)</h2>
            <div class="output-box" id="output-io-float">number1: 25.340000
number2: 45.000000</div>
            <ul class="step-list">
              <li><code>%lf</code> — <code>number1</code>-ը (<code>double</code> փոփոխական) տպելու համար</li>
              <li><code>%f</code> — <code>number2</code>-ը (<code>float</code> փոփոխական) տպելու համար</li>
            </ul>
            <p class="step-text"><strong>Նշում․</strong> Օգտագործել ենք <code>printf("\\n");</code>, որպեսզի <code>number2</code>-ը տպվի նոր տողում։</p>
          `
        },
        {
          title: "char փոփոխականների տպում",
          html: `
            <p class="step-text"><code>char</code> տվյալների տիպի փոփոխական տպելու համար օգտագործում ենք <code>%c</code> ֆորմատավորիչը։</p>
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
            <h2 class="step-subheading">Ելք (Output)</h2>
            <div class="output-box" id="output-io-char">character: h</div>
          `
        },
        {
          title: "Մի քանի փոփոխականի տպում",
          html: `
            <p class="step-text">Կարող ենք նաև միաժամանակ տպել մի քանի փոփոխական՝ մեկ <code>printf()</code> հրահանգով։ Ահա օրինակ՝</p>
            <div class="light-code-card">
              <pre id="pre-io-multi-print">#include &lt;stdio.h&gt;

int main() {
    double salary = 950.5;
    int age = 25;

    printf("age: %d, salary: %lf", age, salary);

    return 0;
}</pre>
              <textarea id="editor-io-multi-print" class="inline-editor" style="display:none;">#include &lt;stdio.h&gt;

int main() {
    double salary = 950.5;
    int age = 25;

    printf("age: %d, salary: %lf", age, salary);

    return 0;
}</textarea>
              <div class="try-row">
                <button class="try-btn" type="button" data-inline-try="io-multi-print">Փորձիր ինքդ</button>
                <button class="try-btn run" type="button" data-inline-run="io-multi-print" style="display:none;">▶ Գործարկել</button>
              </div>
            </div>
            <h2 class="step-subheading">Ելք (Output)</h2>
            <div class="output-box" id="output-io-multi-print">age: 25, salary: 950.500000</div>
            <p class="step-text">Այստեղ առաջին ֆորմատավորիչը՝ <code>%d</code>-ն, տպում է <code>age</code>-ը։ Նմանապես, երկրորդ ֆորմատավորիչը՝ <code>%lf</code>-ը, տպում է <code>salary</code>-ն։</p>
            <p class="step-text">Այժմ, երբ գիտենք տպել փոփոխականները, հաջորդ քայլում կսովորենք օգտատիրոջից մուտք ստանալ։</p>
          `
        },
        {
          title: "Մուտք օգտատիրոջից (Take Input)",
          html: `
            <p class="step-text">C լեզվում օգտատիրոջից մուտք ստանալու համար օգտագործում ենք <code>scanf()</code> ֆունկցիան։</p>
            <p class="step-text">Հաջորդ մի քանի էջերում կսովորենք ստանալ՝</p>
            <ul class="step-list">
              <li><code>int</code> մուտք</li>
              <li><code>float</code> և <code>double</code> մուտք</li>
              <li>միաժամանակ մի քանի մուտք</li>
            </ul>
            <p class="step-text">Սկսենք ամբողջ թվի (integer) մուտքից։</p>
          `
        },
        {
          title: "int մուտքի ստացում",
          html: `
            <div class="light-code-card">
              <pre id="pre-io-scan-int">#include &lt;stdio.h&gt;

int main() {
    int id;
    printf("Enter an integer: ");

    scanf("%d", &amp;id);
    printf("id = %d", id);

    return 0;
}</pre>
              <textarea id="editor-io-scan-int" class="inline-editor" style="display:none;">#include &lt;stdio.h&gt;

int main() {
    int id;
    printf("Enter an integer: ");

    scanf("%d", &amp;id);
    printf("id = %d", id);

    return 0;
}</textarea>
              <div class="try-row">
                <button class="try-btn" type="button" data-inline-try="io-scan-int">Փորձիր ինքդ</button>
                <button class="try-btn run" type="button" data-inline-run="io-scan-int" style="display:none;">▶ Գործարկել</button>
              </div>
            </div>
            <h2 class="step-subheading">Ելք (Output)</h2>
            <div class="output-box" id="output-io-scan-int">Enter an integer: 5
id = 5</div>
            <p class="step-text">Այստեղ այս հրահանգը օգտատիրոջից ստանում է <code>int</code> մուտք՝</p>
            <div class="light-code-card"><pre>scanf("%d", &amp;id);</pre></div>
            <p class="step-text">Ծրագիրը տպում է <code>Enter an integer:</code> և սպասում օգտատիրոջ մուտքին։ Երբ օգտատերը մուտքագրում է <code>5</code>-ի նման թիվ, այն պահվում է <code>id</code> փոփոխականում։</p>
            <p class="step-text"><strong>Նշում․</strong> Որպեսզի ծրագիրն աշխատի, <code>scanf()</code>-ի ներսում <code>id</code>-ի փոխարեն պետք է օգտագործենք <code>&amp;id</code>։ <code>&amp;id</code>-ն <code>id</code> փոփոխականի հասցեն է։ Հասցեներին մանրամասն կանդրադառնանք ցուցիչների (pointers) դասում։</p>
          `
        },
        {
          title: "double և float մուտքի ստացում",
          html: `
            <p class="step-text">Կարող ենք օգտատիրոջից ստանալ <code>double</code> և <code>float</code> մուտք՝ նման կերպ, ինչպես <code>int</code> փոփոխականների դեպքում։ Միակ տարբերությունն այն է, որ <code>double</code>-ի համար պետք է օգտագործենք <code>%lf</code>, իսկ <code>float</code>-ի համար՝ <code>%f</code>։</p>
            <div class="light-code-card">
              <pre id="pre-io-scan-float">#include &lt;stdio.h&gt;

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
              <textarea id="editor-io-scan-float" class="inline-editor" style="display:none;">#include &lt;stdio.h&gt;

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
                <button class="try-btn" type="button" data-inline-try="io-scan-float">Փորձիր ինքդ</button>
                <button class="try-btn run" type="button" data-inline-run="io-scan-float" style="display:none;">▶ Գործարկել</button>
              </div>
            </div>
            <h2 class="step-subheading">Ելք (Output)</h2>
            <div class="output-box" id="output-io-scan-float">Enter a number: 34
Enter another number: 23.7
num1 = 34.000000
num2 = 23.700000</div>
            <p class="step-text">Հաջորդ քայլում կսովորենք միաժամանակ մի քանի մուտք ստանալ մեկ հրահանգով։</p>
          `
        },
        {
          title: "Միաժամանակ մի քանի մուտք և ամփոփում",
          html: `
            <div class="light-code-card">
              <pre id="pre-io-scan-multi">#include &lt;stdio.h&gt;

int main() {
    int num1;
    double num2;

    printf("Enter two numbers: ");
    scanf("%d%lf", &amp;num1, &amp;num2);

    printf("num1 = %d\\n", num1);
    printf("num2 = %lf", num2);
    return 0;
}</pre>
              <textarea id="editor-io-scan-multi" class="inline-editor" style="display:none;">#include &lt;stdio.h&gt;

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
                <button class="try-btn" type="button" data-inline-try="io-scan-multi">Փորձիր ինքդ</button>
                <button class="try-btn run" type="button" data-inline-run="io-scan-multi" style="display:none;">▶ Գործարկել</button>
              </div>
            </div>
            <h2 class="step-subheading">Ելք (Output)</h2>
            <div class="output-box" id="output-io-scan-multi">Enter two numbers: 2
3.5
num1 = 2
num2 = 3.500000</div>
            <p class="step-text"><code>scanf("%d%lf", &amp;num1, &amp;num2);</code> հրահանգում օգտատիրոջ մուտքագրած առաջին ամբողջ թիվը պահվում է <code>num1</code>-ում (<code>%d</code>), իսկ երկրորդ իրական թիվը՝ <code>num2</code>-ում (<code>%lf</code>)։</p>
            <h2 class="step-subheading">Ամփոփում․ Հիմնական կետեր</h2>
            <ul class="step-list">
              <li><code>printf()</code> ֆունկցիան տպում է ելքը էկրանին։</li>
              <li><code>scanf()</code> ֆունկցիան ստանում է մուտք օգտատիրոջից։</li>
            </ul>
            <h2 class="step-subheading">Ֆորմատավորիչներ (Format Specifiers)</h2>
            <table class="summary-table">
              <thead>
                <tr><th>Տվյալների տիպ</th><th>Ֆորմատավորիչ</th></tr>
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
            <p class="step-text">Հաջորդ դասում կսովորենք մեկնաբանությունների և դրանց կիրառման մասին։</p>
          `
        }
      ]
    },
    { title: "Մեկնաբանություններ", type: "steps", steps: [{ title: "// և /* ... */", html: `<p class="step-text">Մեկնաբանությունները կոմպիլյատորը չի կատարում։</p>` }] },
    { title: "Օպերատորներ", type: "steps", steps: [{ title: "Թվաբանական և վերագրման օպերատորներ", html: `<p class="step-text"><code>+</code>, <code>-</code>, <code>*</code>, <code>/</code>, <code>%</code>, <code>++</code>, <code>--</code>։</p>` }] },
    { title: "Տիպերի փոխակերպում", type: "steps", steps: [{ title: "Casting", html: `<p class="step-text"><code>(double) a / b</code> ապահովում է կոտորակային բաժանում։</p>` }] },
    { title: "Ներածության օրինակներ", type: "steps", steps: [{ title: "Օրինակներ", html: `<p class="step-text">Արտադրյալ, <code>%.2lf</code>, <code>sizeof()</code>, փոխանակում։</p>` }] },
    {
      title: "Անցնել թեստը",
      type: "quiz_pack",
      questions: [
        { question: "Այս կոդում ո՞րն է հաստատուն արժեքը (literal)։", code: "int age = 25;", options: ["Ա. age", "Բ. int", "Գ. 25", "Դ. age = 25;"], answerIndex: 2, correctExplanation: "25-ը լիտերալ է։", optionExplanations: { 0: "Փոփոխական է։", 1: "Տիպ է։", 3: "Հրահանգ է։" } },
        { question: "Ինչո՞ւ ենք ներառում stdio.h-ը։", code: "", options: ["Ա. main()", "Բ. printf()", "Գ. return 0", "Դ. Բոլորը"], answerIndex: 1, correctExplanation: "printf()-ի համար։", optionExplanations: { 0: "Ոչ։", 2: "Ոչ։", 3: "Ոչ։" } },
        { question: "int մուտք ստանալու ճիշտ ձևը։", code: "", options: ['Ա. scanf("%d", &var);', 'Բ. printf("%d", var);', "Գ. var = 25;", 'Դ. printf("Enter");'], answerIndex: 0, correctExplanation: "&var հասցեով։", optionExplanations: { 1: "Տպում է։", 2: "Վերագրում է։", 3: "Տեքստ է։" } },
        { question: "double ֆորմատավորիչը։", code: "", options: ["Ա. %f", "Բ. %d", "Գ. %c", "Դ. %lf"], answerIndex: 3, correctExplanation: "%lf։", optionExplanations: { 0: "float։", 1: "int։", 2: "char։" } },
        { question: "Կոդի ելքը։", code: `#include <stdio.h>\nint main() {\n    int x = 10;\n    printf("%d ", x);\n    x = x + 9;\n    printf(" %d", x);\n    return 0;\n}`, options: ["Ա. 10  10", "Բ. 10  9", "Գ. 10  19", "Դ. 19  19"], answerIndex: 2, correctExplanation: "10 և 19։", optionExplanations: { 0: "Փոխվում է։", 1: "Գումարվում է։", 3: "Առաջինը 10 է։" } },
        { question: "x-ի տիպը։", code: `int x = 5;\nfloat a = x;`, options: ["Ա. float", "Բ. void", "Գ. int", "Դ. 1 և 2"], answerIndex: 2, correctExplanation: "int։", optionExplanations: { 0: "a-ն է float։", 1: "Ոչ։", 3: "Ոչ։" } },
        { question: "Արտահայտության արժեքը։", code: `#include <stdio.h>\nint main() {\n    int a = 5, b = 3, result;\n    result = (a * 2) - (b * 3);\n    printf("%d", result);\n    return 0;\n}`, options: ["Ա. 1", "Բ. 9", "Գ. 10", "Դ. Ոչ մեկը"], answerIndex: 0, correctExplanation: "10 - 9 = 1։", optionExplanations: { 1: "Սխալ։", 2: "Սխալ։", 3: "Սխալ։" } }
      ]
    }
  ]
};