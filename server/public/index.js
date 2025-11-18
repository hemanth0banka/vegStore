let count = 0
function fobj(obj) {
  const ele = document.createElement('li')
  const txt = document.createTextNode(`${obj.name} - ${obj.price} - ${obj.quantity}`)
  const ele2 = document.createElement('input')
  const but1 = document.createElement('button')
  but1.innerHTML = 'Buy'
  but1.id = 'but1'
  but1.addEventListener('click', async () => {
    try {
      let q = obj.quantity - Number(ele2.value)
      if (q >= 0) {
        await axios.put(`http://localhost:1000/data/${obj.id}`, { quantity: q })
        obj.quantity = q
        txt.nodeValue = `${obj.name} - ${obj.price} - ${obj.quantity}`
      }
    }
    catch (e) {
      console.log(e)
    }
  })
  const but2 = document.createElement('button')
  but2.innerHTML = 'Delete'
  but2.id = 'but2'
  but2.addEventListener('click', async () => {
    try {
      await axios.delete(`http://localhost:1000/data/${obj.id}`)
      document.querySelector('ul').removeChild(ele)
      document.querySelector('#a10').innerHTML = `Total Items : ${--count}`
    }
    catch (e) {
      console.log(e)
    }
  })
  ele.appendChild(txt)
  ele.appendChild(ele2)
  ele.appendChild(but1)
  ele.appendChild(but2)
  document.querySelector('ul').appendChild(ele)
}
function f(arr) {
  for (let x of arr) {
    fobj(x)
  }
}
window.addEventListener('load', async (event) => {
  event.preventDefault()
  try {
    let data = await axios.get('http://localhost:1000/data')
    console.log(data.data.data)
    f(data.data.data)
    count = data.data.data.length
    document.querySelector('#a10').innerHTML = `Total Items : ${count}`
  }
  catch (e) {
    console.log(e)
  }
})
document.querySelector('form').addEventListener('submit', async (event) => {
  event.preventDefault()
  try {
    let data = await axios.post('http://localhost:1000/data', {
      name: event.target.name.value,
      price: event.target.price.value,
      quantity: event.target.quantity.value
    })
    console.log(data.data.data)
    fobj(data.data.data)
    document.querySelector('#a10').innerHTML = `Total Items : ${++count}`
    document.querySelector('form').reset()
  }
  catch (e) {
    console.log(e)
  }
})