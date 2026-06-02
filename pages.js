(function () {
  function getFormData(form) {
    var data = {};
    new FormData(form).forEach(function (value, key) {
      if (data[key] !== undefined) {
        if (!Array.isArray(data[key])) {
          data[key] = [data[key]];
        }
        data[key].push(value);
      } else {
        data[key] = value;
      }
    });
    return data;
  }

  function setField(form, name, value) {
    var el = form.elements[name];
    if (!el) return;
    if (el.type === 'radio') {
      var radios = form.querySelectorAll('input[name="' + name + '"]');
      radios.forEach(function (r) {
        r.checked = r.value === value;
      });
      return;
    }
    if (el.type === 'checkbox') {
      el.checked = value === 'ON' || value === true;
      return;
    }
    if (el.tagName === 'SELECT') {
      el.value = value;
      return;
    }
    el.value = value == null ? '' : String(value);
  }

  var calcForm = document.getElementById('calc-form');
  if (calcForm) {
    calcForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var data = getFormData(calcForm);
      var a = parseFloat(data.T7);
      var b = parseFloat(data.T8);
      var op = data.D2 || 'сумма';
      var result = '';
      if (data.T7 !== '' && data.T8 !== '' && !isNaN(a) && !isNaN(b)) {
        if (op === 'сумма') result = a + b;
        else if (op === 'среднее') result = (a + b) / 2;
        else if (op === 'максимальное') result = Math.max(a, b);
        else if (op === 'минимальное') result = Math.min(a, b);
      }
      setField(calcForm, 'T9', result === '' ? '' : String(result));
    });
  }

  var regForm = document.getElementById('reg-form');
  if (regForm) {
    regForm.addEventListener('submit', function (e) {
      e.preventDefault();
    });
  }
})();
