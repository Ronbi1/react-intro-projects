// function App() {
//   let companies = [
//     { name: "Tesla", revenue: 140 },
//     { name: "Microsoft", revenue: 300 },
//     { name: "Google", revenue: 600 }
//   ];
//   const showCompany = (name, revenue) => { return <div id={name}>{name} makes {revenue} every year</div> }


//   return (
//     <div className="ex-space">
//       <h4 className='ex-title'>Exercise 1</h4>
//       <div className="exercise" id="ex-1">
//         {companies.map(c => showCompany(c.name, c.revenue))}
//       </div>
//     </div>
//   )
// }

function App() {
  const getClassName = (temperature) => {
    if (temperature < 15) {
      return "freezing";
    }
    else if (temperature >= 15 && temperature <= 30) {
      return "fair";
    } else {
      return "hell-scape";
    }
  }
  const currentTemp = 40;

  return (
    <div className="ex-space">
      <h4 className='ex-title'>Exercise 2</h4>
      <div className="exercise" id="ex-2">
        <div id="weatherBox" className={getClassName(currentTemp)}>{getClassName(currentTemp)}</div>
      </div>
    </div>
  )
}

// <div id="weatherBox" class={temperature}></div>

export default App;

