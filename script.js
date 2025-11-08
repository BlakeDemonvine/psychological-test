const questions = [
  '我如果不能好好對待伴侶，會覺得有愧於心',
  '只要有能力，我一定不計代價地回報我的伴侶',
  '我很感謝伴侶替我扛下了許多我該負的責任',
  '我很高興我的伴侶有與眾不同的優點',
  '身為伴侶的另一半，我特別覺得驕傲',
  '我的伴侶的某些特質總是帶給我許多啟發',
  '我的伴侶讓我感覺和他/她很接近',
  '我很享受與伴侶獨處的時光',
  '在所有人當中，我最喜歡和伴侶分享我對事情的看法',
  '我們彼此都很能了解對方的感受',
  '我知道我們在彼此心中佔有極為重要的地位',
  '即使彼此相隔很遠、分隔很久，我們都會有心靈相契的感覺'
];

let content = document.getElementById('content');

for (let i = 0; i < questions.length; i++) {
  // 外層容器
  let outer = document.createElement('div');
  outer.classList.add('type-card');

  // 題目文字
  let title = document.createElement('h3');
  title.textContent = `${i + 1}. ${questions[i]}`;
  outer.appendChild(title);

  // 五個選項（單選）
  const options = ['非常不符合', '相當不符合', '勉強符合', '相當符合', '非常符合'];
  let optionsDiv = document.createElement('div');
  optionsDiv.classList.add('options');
  optionsDiv.id = `q${i}`;

  options.forEach((text, index) => {
    let label = document.createElement('label');
    let input = document.createElement('input');
    input.type = 'radio';
    input.name = `q${i + 1}`;
    input.value = index + 1;
    label.appendChild(input);
    label.append(text);
    optionsDiv.appendChild(label);
  });

  outer.appendChild(optionsDiv);
  content.appendChild(outer);
}

function getAns() {
  let ans = []
  for (let i = 0; i < questions.length; i++) {
    let selected = document.querySelector(`input[name="q${i + 1}"]:checked`);
    if (selected) {
      ans.push(Number(selected.value));
    }
    else {
      alert('你尚有問題還未回答');
      return;
    }
  }
  let anses = [
    ans[0]+ans[1]+ans[2],
    ans[3]+ans[4]+ans[5],
    ans[6]+ans[7]+ans[8],
    ans[9]+ans[10]+ans[11]
  ]

  content.innerHTML = '<canvas id="myChart"></canvas>';

  const minVal = 0;
  const maxVal = 15;

  new Chart(document.getElementById('myChart'), {
    type: 'radar',
    data: {
      labels: ['感激之情','欣賞之情', '親近之情', '契合之情'], // 四個軸的名稱
      datasets: [{
        label: '測驗結果',
        data: anses,
        backgroundColor: 'rgba(54, 162, 235, 0.3)',
        borderColor: 'rgba(54, 162, 235, 1)',
        borderWidth: 2,
        pointBackgroundColor: 'rgba(54, 162, 235, 1)'
      }]
    },
    options: {
      responsive: false,
      maintainAspectRatio: false,
      scales: {
        r: {
          min: minVal,
          max: maxVal,
          ticks: {
            stepSize: 3,
            color: '#666'
          },
          grid: {
            color: '#ccc'
          },
          pointLabels: {
            font: {
              size: 14
            },
            color: '#333'
          }
        }
      },
      plugins: {
        legend: {
          display: false
        }
      }
    }
  });

  document.getElementById('submit').remove();

  /*
  document.getElementById('submit').innerHTML = `
    <h3>欣賞之情</h3>
    <p>因喜愛對方的個性或能力所產生的愛慕或讚美之情。</p>
    <h3>感激之情</h3>
    <p>感受到對方的付出或包容時，產生感動、感恩或是難以回報的情感。</p>
    <h3>親近之情</h3>
    <p>共同生命經驗下，產生與對方靠近、共同陪伴、分享與分擔的情感。</p>
    <h3>契合之情</h3>
    <p>對對方有深刻的了解與信任，而願意尊重、支持彼此的目標與信念，並產生無可取代的情感。</p>
  `;
  */
}