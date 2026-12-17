import "./soapNote.css";


interface Note {
  id: number,
  subjective: string;
  objective: string;
  assessment: string;
  plan: string;
  important: boolean;
}


const SoapNote = () => {


  return(
    <div className="main">
      <div className="header-top">
        <h1 className="app-name">TurnAround</h1>
      </div>
    </div>
  )
}

export default SoapNote;