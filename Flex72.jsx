import "./Flex72.css"
import c3 from "./c1.jpg"
import { FcOk } from "react-icons/fc";

function Flex72(){
    return(
        <div className="main7290">
            <div className="main721"><p>Payment Detail</p></div>
            <div className="main722"><p>complete your purchase item by providing your payment detail order.</p></div>
            <div className="main723"><p>Email Address</p></div>
            <div className="main724"><input type="text" id="text" placeholder="type email"/><p><FcOk /></p></div>
            <div className="main725"><p>Card detail</p></div>
            <div className="main726"><input type="text" id="text" placeholder=" card number      MM/YY                  | CVC"/></div>
            <div className="main727"><p>Card Holder</p></div>
            <div className="main728"><p></p><input type="text" id="text" placeholder="Card Holder"/></div>
            <div className="main729"><p>Billing Address</p></div>
            <div className="main7210">
                <div className="main72101">
                    <div className="main721011"><img src={c3}/></div>
                     <div className="main721012"><p>7851 Garflied Ave,Huntington Beach</p></div>
                      <div className="main721013"><p><FcOk /></p></div>
                </div>
                <div className="main72102">
                    <div className="main721021"><p>Caifomial(CA)</p></div>
                     <div className="main721022"><p>92648</p></div>
                </div>
            </div>
            <div className="main7211">
                <div className="bo1"><p>Subtotal</p></div>
                <div className="bo2"><p>$397.00</p></div>
            </div>
            <div className="main7212">
                  <div className="bo1"><p>Vat(20%)</p></div>
                <div className="bo2"><p>$2.89</p></div>
            </div>
            <div className="main7213">
                  <div className="bo3"><p>Total</p></div>
                <div className="bo4"><p>$399.89</p></div>
            </div>
            <div className="main7214"><button>Pay $399.89 </button></div>
        </div>
    )
}
export default Flex72;