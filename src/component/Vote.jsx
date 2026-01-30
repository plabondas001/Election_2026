import { useState } from "react";

const Vote = () => {


  // useState
  const [vote, setvote] = useState(0);
  const [bnp, setbnp] = useState(0);
  const [ncp, setncp] = useState(0);
  const [jamat, setjamat] = useState(0);




  // eventhandler
  const voteBnp = () => {
    const countBnp = bnp + 1;
    const total = vote + 1;
    setbnp(countBnp);
    setvote(total);
  };


  const voteNcp = () => {
    const countNcp = ncp + 1;
    const total = vote + 1;
    setncp(countNcp);
    setvote(total);
  };


  const voteJamat = () => {
    const countJamat = jamat + 1;
    const total = vote + 1;
    setjamat(countJamat);
    setvote(total);
  };



  // Style
  const styleGround = {
    border: "2px solid #ABDADC",
    color: "#DDE6ED",
    width: "100%",
    padding: "5px",
    backgroundColor: "#395B64",
    boxShadow: "5px 5px 15px 5px #00ffffe1",
    borderRadius: "20px",
  };

  // link 
  const aLink ={
    color: '#DDE6ED'
  }

  // style button
  const btnStl = {
    display: "flex",
    justifyContent: "center",
    gap: "15px",
    marginBottom: "20px",
  };




  // img
  const elec = {
    width: "150px",
    height: "100px",
    marginTop: "5px",
  };




  // copyright
  const copyrig = {
   borderTop: '1px solid #00ffffab',
   opacity: '0.6'
  }

  return (
    <div style={styleGround}>

      {/* img */}
      <img style={elec} src="./src/assets/election.png" alt=""></img>


    {/* condition */}
      {bnp > 5 && bnp < 9 && <h1>বাংলাদেশ জিন্দাবাদ</h1>}
      {bnp > 8 && bnp < 10 && alert("BE CAREFUL ☠️")}
      {bnp > 9 && <a href="https://vt.tiktok.com/ZSaQortLn/" target="blank"><h1 style={aLink}>জয় বাংলা</h1></a>}

      {ncp > 5 && ncp < 9 && <h1>ইনকিলাব জিন্দাবাদ</h1>}
      {ncp > 8 && ncp < 10 && alert("BE CAREFUL ☠️")}
      {ncp > 9 && <a href="https://vt.tiktok.com/ZSaQortLn/" target="blank"><h1 style={aLink}>জয় বাংলা</h1></a>}


      {jamat > 5 && jamat < 9 && (
        <h1>হরি হরি হরি বোল, দাঁড়িপাল্লা টেনে তোল</h1>
      )}
      {jamat > 8 && jamat < 10 && alert("BE CAREFUL ☠️")}
      {jamat > 9 && <a href="https://vt.tiktok.com/ZSaQortLn/" target="blank"><h1 style={aLink}>জয় বাংলা</h1></a>}



      {/* First Name */}
      <h1>Election of Bangladesh 2026</h1>
      <h2>BNP 🌾: {bnp}</h2>
      <h2>NCP 🪷 :{ncp}</h2>
      <h2>JAMAAT ⚖️ : {jamat}</h2>
      <h4>Total Votes : {vote}</h4>

   
      {/* second button */}
      <div style={btnStl}>
        <button onClick={voteBnp}>BNP</button>
        <button onClick={voteNcp}>NCP</button>
        <button onClick={voteJamat}>JAMAAT</button>
      </div>


      {/* copyright */}
      <div style={copyrig}>
        <p>Copyright © 2026 - All right reserved by Plabon</p>
      </div>

    </div>
  );
};

export default Vote;
