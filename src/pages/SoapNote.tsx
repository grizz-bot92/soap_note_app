interface Note {
  id: number,
  subjective: string;
  objective: string;
  assessment: string;
  plan: string;
  important: boolean;
}

const notes: Note[] = [
  {
    id: 1,
    subjective: "Client wants  a full body massage with concentration on the upper back.",
    objective: "fb, dtm, upper focus",
    assessment: "neck, ub, shoulders",
    plan: "massage as needed",
    important: true
  },
  {
    id: 2,
    subjective: "Client wants  a full body massage with concentration on the lower body.",
    objective: "fb, dtm, lower focus",
    assessment: "neck, ub, quads",
    plan: "massage as needed",
    important: true
  },
  {
    id: 3,
    subjective: "Client wants  a full body massage with concentration on the upper back.",
    objective: "fb, dtm, upper focus",
    assessment: "neck, ub, shoulders",
    plan: "massage as needed",
    important: true
  }
]

console.log(notes[0])

const SoapNote = () => {
  return(
    <div>
      <p>Hello Soap</p>
    </div>
  )
}

export default SoapNote;