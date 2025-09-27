// 엄마의 장바구니 목록을 객체 배열로 만들어 'momCart' 상수에 할당합니다.
// 각 객체는 상품의 이름(name)과 가격(price) 정보를 담고 있습니다.
const momCart = [
  { name: "치즈", price: 3000 },
  { name: "우유", price: 2500 },
  { name: "빵", price: 2000 },
  { name: "과자", price: 1500 },
  { name: "계란", price: 500 }, // slice(0, 5)에 의해 이 요소는 포함되지 않습니다.
  { name: "생수", price: 1000 }, // slice(0, 5)에 의해 이 요소는 포함되지 않습니다.
];

// momCart 배열에 메서드 체이닝(method chaining)을 사용하여 총 가격을 계산합니다.
const totalPrice = momCart
  // 1. slice(0, 5): 배열의 일부를 복사하여 새로운 배열을 만듭니다.
  // 인덱스 0부터 인덱스 5 '전'까지(즉, 인덱스 0, 1, 2, 3, 4)의 요소를 선택합니다.
  // slice는 원본 배열을 변경하지 않습니다.
  // 선택된 배열: [{ name: "치즈", price: 3000 }, { name: "우유", price: 2500 }, { name: "빵", price: 2000 }, { name: "과자", price: 1500 }, { name: "계란", price: 500 }]
  .slice(0, 5)
  // 2. reduce(): 위에서 잘라낸 배열의 모든 요소를 순회하며 하나의 결과값을 만듭니다.
  // (total, item) => total + item.price : 콜백 함수. 'total'은 누적값, 'item'은 현재 요소입니다.
  // 각 요소(item)의 price 속성 값을 누적값(total)에 계속 더해 나갑니다.
  // 0 : reduce 메서드의 초기값(initialValue). total은 0부터 시작합니다.
  // 계산 과정: (0 + 3000) -> (3000 + 2500) -> (5500 + 2000) -> (7500 + 1500) -> (9000 + 500) = 9500
  .reduce((total, item) => total + item.price, 0);

// "총 결제할 금액 : "이라는 문자열과 함께 최종 계산된 totalPrice(9500)를 콘솔에 출력합니다.
console.log("총 결제할 금액 : ", totalPrice);
