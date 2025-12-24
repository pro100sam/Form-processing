document.querySelector('.main__submit').addEventListener('click', () => {
  let firstName = document.querySelector('#firstName__input');
  let lastName = document.querySelector('#lastName__input');
  let email = document.querySelector('#email__input');
  let generalEnquiry = document.querySelector('#generalEnquiry__input');
  let supportRequest = document.querySelector('#supportRequest__input');
  let message = document.querySelector('.message__textarea');
  let consent = document.querySelector('#consent__input');
  let stop;
  let queryType;
  let specialCharacters = '`@#$%&*()_+=';

  Element.prototype.animateEmpty = function (part) {
    this.animate([{ [part]: 'red' }, { [part]: 'initial' }], {
      duration: 1000,
      iterations: 1,
    });
  };

  Element.prototype.animateSpecialCharacters = function () {
    this.animate([{ color: 'red' }, { color: '#e0f1e8' }], {
      duration: 5000,
      iterations: 1,
    });
  };

  if (!generalEnquiry.checked && !supportRequest.checked) {
    document.querySelector('.queryType__label').animateEmpty('color');
    stop = true;
  }

  function validation(elem1, elem2) {
    if (elem1.value.length < 5 || elem1.value.length > 30) {
      document.querySelector('.validationEmpty').animateSpecialCharacters();
      elem1.animateEmpty('borderColor');
      console.log(elem2);

      document.querySelector(elem2).animateEmpty('color');
      stop = true;
      console.log(234);
    }
  }
  validation(firstName, '.message__label');
  validation(lastName, '.firstName__label');
  validation(email, '.email__label');
  validation(message, '.message__label');

  if (generalEnquiry.checked) {
    queryType = 1;
  } else queryType = 2;

  if (consent.checked) {
    consent = true;
  } else consent = false;

  if (!stop) {
    for (let i = 0; i < specialCharacters.length; i++) {
      if (
        firstName.value.includes(specialCharacters[i]) ||
        lastName.value.includes(specialCharacters[i]) ||
        message.value.includes(specialCharacters[i])
      ) {
        document
          .querySelector('.validationSpecialCharacters')
          .animateSpecialCharacters();
        stop = true;
      }
    }
  }
  if (!stop) {
    {
      console.log({
        firsName: firstName.value,
        lastName: lastName.value,
        email: email.value,
        queryType: queryType,
        message: message.value,
        consent: consent,
      });
    }
  }
});
