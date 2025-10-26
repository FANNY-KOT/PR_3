export const random = num => Math.ceil(Math.random() * num)

export const generateLog = (
  firstPerson,
  secondPerson,
  damage,
  hpLeft,
  hpTotal
) => {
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

export const renderLog = text => {
  const $logs = document.getElementById('logs')
  const p = document.createElement('p')
  p.innerText = text
  $logs.insertBefore(p, $logs.firstChild)
}
