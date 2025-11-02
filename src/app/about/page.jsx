async function takeTime(){
     await new Promise((resolve)=>{
        throw new Error("Error in About Page");
        setTimeout(resolve,3000)
     })
}

export default async function About() {
    await takeTime();
  return (
    <div>
      <h1>This is About Page</h1>
    </div>
  )
}

