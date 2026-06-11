// details.js


let 상품명 = localStorage
            .getItem('상품명');
  console.log(상품명);

let 상세페이지내용태그 = document
                        .getElementById('상세페이지내용');

상세페이지내용태그.innerHTML = "";

상세페이지내용태그.innerHTML = `<img width="500px"   
      src="../images/${상품명}.png" alt="데님재킷">
            <div class="details-content">
              <h3>데님자켓</h3>
              <p>청 데님 자켓 입니다.</p>
              <input type="number" value="1">
              <select>
                <option value="">S</option>
                <option value="">M</option>
                <option value="">L</option>
                <option value="">XL</option>
              </select>
              <br>

              <button>장바구니 담기</button>
              <button>바로구매</button>
            </div>`;

/////////////////////////////////////////////////////////////////////////////
let 탭내용들 = {

  '상품상세' : '<img src="../images/상품상세설명이미지.png" alt="">',
  '상품평' : '<img src="../images/상품평이미지.png" alt="">',
  '상품문의' : '<img src="../images/상품문의이미지.png" alt="">',
  '배송/교환/반품' : '<img src="../images/배송_교환_반품이미지.png" alt="">',
}

  let 모든버튼태그들 = document.
                      getElementsByClassName("tab-btn");
  console.log(모든버튼태그들);

function 탭변경(tab메뉴,클릭한버튼){
  // 1. 버튼이 클릭되면 기존 active디자인을 모두 제거하고
  // getElementsByTagName() 현재 페이지에 있는 모든 버튼 태그를
  // 다가져와서 문제가 발생한다. 
  // 나는 탭 메뉴버튼들만 그룹지어서 가져오고 싶다.

  for(버튼 of 모든버튼태그들){
    버튼.classList.remove('active');
  }

  // 2. 현재 클릭된 태그만 디자인 달기
  클릭한버튼.classList.add('active');

  let 탭이미지태그 = document
                    .getElementById('탭내용보이기');

  탭이미지태그.innerHTML = "";
  
  탭이미지태그.innerHTML = 탭내용들[tab메뉴]

  console.log('현재탭은뭐니?',[tab메뉴]);
}