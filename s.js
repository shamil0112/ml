function popup(image, productName, price) {
  
  let oldPopup = document.getElementsByClassName('center-division')[0];
  if (oldPopup){
     oldPopup.remove();
   }
    

  var main = document.createElement('div');
  main.setAttribute('class', 'center-division');
  document.getElementsByTagName('body')[0].appendChild(main)
  

  var popup = document.createElement('div');
  popup.setAttribute('class', 'center_div_parent');
  main.appendChild(popup);

 var close = document.createElement('a');
 close.setAttribute('class', 'close');
 var closeText = document.createTextNode('X');
 close.appendChild(closeText);
 close.onclick = function () {
  main.remove();
};
 popup.appendChild(close);

  var contentWrapper = document.createElement('div');
  contentWrapper.setAttribute('class', 'popup-wrapper');
  popup.appendChild(contentWrapper);

  // Left Side
  var left = document.createElement('div');
  left.setAttribute('class','popup-left');
  contentWrapper.appendChild(left);


  
  var img = document.createElement('img');
  img.setAttribute('src',image)
  img.setAttribute('class','popup-img');
  left.appendChild(img);

  var name = document.createElement('p');
  name.setAttribute('class', 'product-name');
  var nameText = document.createTextNode(productName);
  name.appendChild(nameText);
  left.appendChild(name);

  var priceTag = document.createElement('p');
  priceTag.setAttribute('class', 'total-price');
  var priceText = document.createTextNode(price);
  priceTag.appendChild(priceText);
  left.appendChild(priceTag);

  var qtyBox = document.createElement('div');
  qtyBox.setAttribute('class','qty-box');

  var quantity = 1;

  var minus = document.createElement('button');
  minus.setAttribute('class','qty-btn');
  minus.appendChild(document.createTextNode('-'));
  qtyBox.appendChild(minus);

  var qty = document.createElement('input');
  qty.setAttribute('type', 'text');
  qty.setAttribute('value', '1');
  qty.setAttribute('readonly', true);
  qty.setAttribute('class', 'qty-input');
  qtyBox.appendChild(qty);
 

  var plus = document.createElement('button');
  plus.setAttribute('class','qty-btn');
  plus.appendChild(document.createTextNode('+'));
  qtyBox.appendChild(plus);

  left.appendChild(qtyBox);

  function updatePriceDisplay() {
    qty.setAttribute('value', quantity);
    priceTag.innerHTML = '';
    priceTag.appendChild(document.createTextNode(price * quantity));
  }

  plus.onclick = function () {
    quantity++;
    updatePriceDisplay();
  };

  minus.onclick = function () {
    if (quantity > 1) {
      quantity--;
      updatePriceDisplay();
    }
  };

  // Right Side
  var right = document.createElement('div');
  right.setAttribute('class','popup-right');
  contentWrapper.appendChild(right);

  var title = document.createElement('h2');
  title.setAttribute('class', 'form-title');
  title.appendChild(document.createTextNode('Enter Your Details'));
  right.appendChild(title);

  var input = document.createElement('input');
  input.setAttribute('type','text');
  input.setAttribute('placeholder','Your Name');
  input.setAttribute('class','form-input');
  right.appendChild(input);

  var textarea = document.createElement('textarea');
  textarea.setAttribute('placeholder', 'Address');
  textarea.setAttribute('class','form-textarea');
  right.appendChild(textarea);

  var btn = document.createElement('button');
  btn.setAttribute('class','form-button');
  btn.appendChild(document.createTextNode('Buy'));
  btn.onclick = function () {
    main.remove();
  };
  right.appendChild(btn);
}