window.COURSE_DATA = window.COURSE_DATA || {};
window.COURSE_DATA.c = window.COURSE_DATA.c || {};

window.COURSE_DATA.c.ch1 = {
  id: 1,
  title: "Ներածություն C-ին",
  lessons: [
    {
      title: "Սկզբնական քայլեր",
      type: "steps",
      steps: [
        {
          title: "Բարի գալուստ C",
          html: `
            <p class="step-text">ՎԵԿՏՈՐԻՍ հարթակում C ուղղությունը տալիս է հիմնարար պատկերացում հիշողության և կատարման հոսքի մասին։</p>
            <p class="step-text">Առաջին ծրագիրը կատարում է <code>main()</code> ֆունկցիան՝ տպելով էկրանին։</p>
          `
        },
        {
          title: "«Բարև, աշխարհ!»",
          html: `
            <div class="code-box">#include &lt;stdio.h&gt;

int main() {
    printf("Hello, World!");
    return 0;
}</div>
            <p class="step-text">Ելքը՝ <code>Hello, World!</code></p>
          `
        }
      ]
    },
    {
      title: "Փոփոխականներ և տիպեր",
      type: "lesson",
      body: "C լեզվում յուրաքանչյուր փոփոխական ունի հստակ տիպ՝ int, double, char։",
      code: '#include <stdio.h>\nint main() { int age = 25; printf("age = %d\\n", age); return 0; }'
    }
  ]
};