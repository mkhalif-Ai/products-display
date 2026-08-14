export function Card(props){
  return (
    <div    style={{
    border: "2px solid black",
    padding: "12px 20px",
    margin: "15px 0",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    fontSize: "32px"
  }}
>
      <p>{props.name}</p>
      <p>{props.price}</p>
    </div>

  )
}