import "./Flex71.css"
import { HiInformationCircle } from "react-icons/hi";
import im1 from "./im1.jpg"
import im2 from "./im2.jpg"
import im3 from "./im3.jpg"
import c1 from "./c2.png"
import c2 from "./c3.png"
import { IoIosRadioButtonOff } from "react-icons/io";
function Flex71(){
    return(
        <div className="box1">
            <div className="box11"><p>Summary Order</p></div>
            <div className="box12"><p>Check your item and select your shipping for better experience order item.</p></div>
            <div className="box13">
                <div className="box131">
                    <div className="box1311"><img src ={im1}/></div>
                     <div className="box1312">
                        <div className="box13121"><p>New Balance 57/40 Men's Sneakers-Mindful Grey</p></div>
                        <div className="box13122">
                            <div className="box131221"><p>$ 129.00</p></div>
                            <div className="box131222"><p>$ 189.00</p></div>
                        </div>
                     </div>
                      <div className="box1313"><p>42 EU-8.5US</p></div>
                </div>
                <div className="box132">
                    <div className="box1311"><img src ={im2}/></div>
                     <div className="box1312">
                        <div className="box13121"><p>New Balance 997H Men's Sneakers-Grey</p></div>
                        <div className="box13122">
                            <div className="box131221"><p>$ 119.00</p></div>
                            <div className="box131222"><p>$ 179.00</p></div>
                        </div>
                     </div>
                      <div className="box1313"><p>42.5 EU-9US</p></div>
                </div>
                <div className="box133">
                    <div className="box1311"><img src ={im3}/></div>
                     <div className="box1312">
                        <div className="box13121"><p>New Balance 57/40 Women's-Oyster Pink</p></div>
                        <div className="box13122">
                            <div className="box131221"><p>$ 149.00</p></div>
                            <div className="box131222"><p>$ 299.00</p></div>
                        </div>
                     </div>
                      <div className="box1313"><p>41.5 EU-8US</p></div>
                </div>
            </div>
            <div className="box14"><p>Available Shipping Method <HiInformationCircle /> </p></div>
            <div className="box15">
                <div className="box151"><img src ={c1}/></div>
                <div className="box152">
                    <div className="box1521"><p>Fedex Delivery</p></div>
                    <div className="box1522"><p>Delivery:2-3 days work</p></div>
                </div>
                <div className="box153"><p>Free</p><input type="radio" value=" Free" name="class"/></div>
            </div>
            <div className="box16"><p>Availeble international Shipping:</p></div>
            <div className="box17">
                     <div className="box151"><img src ={c2}/></div>
                <div className="box152">
                    <div className="box1521"><p>DHL Delivery</p></div>
                    <div className="box1522"><p>Delivery:2-3 days work</p></div>
                </div>
                <div className="box153"><p>$ 12.00</p><input type="radio" value=" Free" name="class"/></div>
            </div>
        </div>
    )
}
export default Flex71;