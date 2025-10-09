const $btnKick = document.getElementById('btn-kick')
const $btnQuick = document.getElementById('btn-quick')
const $logs = document.getElementById('logs')

function random (num) {
  return Math.ceil(Math.random() * num)
}

function generateLog (firstPerson, secondPerson, damage, hpLeft, hpTotal) {
  const { name: name1 } = firstPerson
  const { name: name2 } = secondPerson

  const logs = [
    `${name1} згадав щось важливе, але ${name2} не стримався й вдарив!`,
    `${name1} моргнув — і ${name2} одразу провів точний удар.`,
    `${name1} засміявся, а ${name2} скористався моментом і атакував.`,
    `${name1} розгубився, а ${name2} миттєво вдарив у корпус.`,
    `${name1} відволікся, але ${name2} не дав шансів.`,
    `${name1} крикнув, та ${name2} з усієї сили вдарив.`,
    `${name1} зробив крок назад — ${name2} пішов у наступ.`,
    `${name1} не очікував такого — ${name2} завдав критичного удару!`,
    `${name1} підняв руки для захисту, але ${name2} пробив оборону.`,
    `${name1} розслабився — ${name2} скористався моментом.`
  ]

  const text = logs[random(logs.length) - 1]
  return `${text}  -${damage} HP [${hpLeft}/${hpTotal}]`
}

function renderLog (text) {
  const p = document.createElement('p')
  p.innerText = text
  $logs.insertBefore(p, $logs.firstChild)
}

function createPlayer ({ name, id }) {
  const elHP = document.getElementById(`health-${id}`)
  const elProgressbar = document.getElementById(`progressbar-${id}`)

  const player = {
    name,
    defaultHP: 100,
    damageHP: 100,
    lost: false,
    elHP,
    elProgressbar,

    renderHPLife () {
      const { damageHP, defaultHP, elHP } = this
      elHP.innerText = `${damageHP} / ${defaultHP}`
    },

    renderProgressbarHP () {
      const { damageHP, elProgressbar } = this
      elProgressbar.style.width = `${damageHP}%`
      elProgressbar.style.background =
        damageHP > 60 ? '#4CAF50' : damageHP > 30 ? '#FF9800' : '#F44336'
    },

    renderHP () {
      this.renderHPLife()
      this.renderProgressbarHP()
    },

    changeHP (count, enemy) {
      const { name, defaultHP } = this

      if (this.damageHP <= count) {
        this.damageHP = 0
        this.renderHP()
        if (!this.lost) {
          alert(`О ні! ${name} вибув з бою!`)
          this.lost = true
        }
      } else {
        this.damageHP -= count
        this.renderHP()

        const log = generateLog(enemy, this, count, this.damageHP, defaultHP)
        renderLog(log)
      }
    }
  }

  return player
}

const character = createPlayer({ name: 'Pikachu', id: 'character' })
const enemy1 = createPlayer({ name: 'Charmander', id: 'enemy1' })
const enemy2 = createPlayer({ name: 'Bulbasaur', id: 'enemy2' })

function attack (attacker, defender, maxDamage) {
  const damage = random(maxDamage)
  defender.changeHP(damage, attacker)
}

$btnKick.addEventListener('click', () => {
  console.log('⚡ Thunder Jolt!')
  attack(character, enemy1, 20)
  attack(character, enemy2, 20)
})

$btnQuick.addEventListener('click', () => {
  console.log('💨 Quick Attack!')
  attack(character, enemy1, 10)
  attack(character, enemy2, 10)
})

function init () {
  character.renderHP()
  enemy1.renderHP()
  enemy2.renderHP()
}

init()
