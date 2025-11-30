/** @jsxImportSource @emotion/react */
import "./App.css";
import { css as cssFunction } from "@emotion/react"; // For css={css``}

import iconFrown from "./assets/icons/alert-frown.png"
import iconCircle from "./assets/icons/alert-circle.png"
import iconTriangle from "./assets/icons/alert-triangle.png"
import iconCheckCircle from "./assets/icons/alert-check-circle.png"

function Alert(props){
  let style;
  let emoji;

  let message;

  let basicStyle =  cssFunction`
      display:flex;
      align-items:center;
      width:; 650px;
      height: 76px; 
      padding:5px;
      border-radius: 10px;
      font-weight:bold; 
      font-size:22px;
      margin-bottom:15px;

      .emoji {
       display:block;
       padding:0px 10px;
      }
    `;

  if (props.style === "error") {
    emoji = iconFrown;
    message = props.message;

    style = cssFunction`
      background-color: #F9C8C8;
    `;
  } 
  else if (props.style === "warning") {

    emoji = iconTriangle;
    message = props.message;

    style = cssFunction`
      background-color: #F9D9C8;
    `;
  } 
  else if (props.style === "info") {

    emoji = iconCircle;
    message = props.message;

    style = cssFunction`
      background-color: #F9EBC8;
    `;
  } 
  else if (props.style === "success") {

    emoji = iconCheckCircle;
    message = props.message;

    style = cssFunction`
      background-color: #CEF7CD;
    `;
  } 
  
  return ( 
  
  <div className={style} css={[basicStyle,style]}>
    <div className="emoji"><img src={emoji}></img></div>
    <div className="message">{message}</div>
  </div> );

}


function Button(props) {
  let style;

  let basicStyle = cssFunction`
      padding:0px;
      font-size: 24px;
      border-radius: 4px;
      color: white;
      font-weight: bold;
      width:172px;
      height:50px;
    `;

  if (props.style === "primary") {
    style = cssFunction`
     background-color:#074EE8;
    `;

  } else if (props.style === "secondary") {
    style = cssFunction`
      background-color:#07A4E8;
    `;
  }
  else if (props.style === "error") {
    style = cssFunction`
      background-color: #DE5753;
    `;
  }
  else if (props.style === "success") {
    style = cssFunction`
      background-color: #26B795;
    `;
  }

  return (
    <button className="regular-button" css={[basicStyle,style]}>
      {props.name}
    </button>
  );
}

function App() {
  return (
    <div className="App">
      <div className="button-components-section">
        {/* Render Button 2 แบบ */}

        <div className="group">
          <div className="row">
            <div>Primary</div>
            <div><Button style="primary" name="Large" /></div>
          </div>
          <div className="row">
            <div>Secondary</div>
            <div><Button style="secondary" name="Large" /></div>
          </div>  
        </div>

        <div className="group">
          <div className="row">
            <div>Error</div>
            <div><Button style="error" name="Large" /></div>
          </div>
          <div className="row">
            <div>Success</div>
            <div><Button style="success" name="Large" /></div>
          </div>  
        </div>

        <hr />
     </div>
        <div className="alert-components-section">
          {/* Render Alert 4 แบบ */}

          <Alert style="error" message="This is error alert box"/>
          <Alert style="warning" message="This is warning alert box" />
          <Alert style="info" message="This is info alert box" />
          <Alert style="success" message="This is success alert box" />
          
      </div>
   
    </div>
  );
}

export default App;
