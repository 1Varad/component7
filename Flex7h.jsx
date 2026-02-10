import "./Flex7h.css"
import { FcCheckmark } from "react-icons/fc";
import { TbCircleNumber2Filled } from "react-icons/tb";
import { TbCircleNumber3 } from "react-icons/tb";
import { FcApproval } from "react-icons/fc";

function Flex7h(){
    return(
        <div className="main7">
            <div className="main71"><p>Wearup.</p></div>
            <div className="main72"><p> | order overview</p></div>
            <div className="main73"><p><FcApproval /></p></div>
            <div className="main74">
                <div className="main741"><p>Information--------</p></div>
                <div className="main742"><p> <TbCircleNumber2Filled /></p></div>
                <div className="main743"><p>Payment detail-------</p></div>
                <div className="main744"><p><TbCircleNumber3 /></p></div>
                <div className="main745"><p>complete Order</p></div>
            </div>
        </div>
    )
}
export default Flex7h;