import "./index.css";

function App() {
  return (
    <article className="w-[35vw] min-w-50 relative border-2 border-black pt-35 px-4 ml-2.5">
      <Header />
      <Main />
      <Footer />
    </article>
  );
}
function Header() {
  return (
    <header className=" w-full">
      <img
        src="/user-3.jpg"
        alt=""
        className="absolute top-0 left-0 right-0 h-40 block mb-4 w-full"
      />
      <h1 className="font-sans font-bold text-[1.8rem] mt-6 tracking-wide">
        Jonas Schmedtman
      </h1>
    </header>
  );
}

function Main() {
  return (
    <p className="tracking-wide font-mono mt-2">
      Full-stack web developer and teacher at udemy When not coding or preparing
      a course I like to play board games, to cook {"("} and eat {")"}, or just
      enjoy the sun at the beach
    </p>
  );
}

function Footer() {
  return (
    <footer className="[&>_span]:inline-block [&>_span]:m-1.75">
      {" "}
      <Skill skill="HTML + CSS" color="blue" />
      <Skill skill="JavaScript" color="green" />
      <Skill skill="Web Design" color="gold" />
      <Skill skill="React" color="purple" />
      <Skill skill="Svelte" color="pink" />
    </footer>
  );
}
function Skill(props) {
  return <span style={{ backgroundColor: props.color }}>{props.skill}</span>;
}
export default App;
