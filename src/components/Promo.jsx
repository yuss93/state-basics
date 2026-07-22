function PromoHeading(props){
    return(
        <div>
        <h1>{props.discount}</h1>
        <h1>{props.heading}</h1>
        </div>
    )
}
function Promo(){
    const data = {
        heading: "99% of all items!",
        callToAction: "Everything must go!"
    }
    return(
        <div>
            <PromoHeading discount="80% off sale!"
            heading={data.heading}
            callToAction={data.callToAction}
            />

        </div>
    );
}
export default Promo;