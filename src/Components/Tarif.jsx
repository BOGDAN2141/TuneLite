import React from "react";

const Tarif = () => {
    return(
        <div className="container3">
            <h1>Choose your Tarif</h1>

            <div className="tarif-wrapper">

                <div className="tarif-card">
                    <div className="tarif-left">
                        <h2>Free</h2>
                    </div>
                    <div className="tarif-features">
                        <p>Ads included</p>
                        <p>Basic music</p>
                        <p>Limited skips</p>
                    </div>
                    <div className="tarif-right">
                        <p className="price">0.00$</p>
                        <button className="button">Choose</button>
                    </div>
                </div>

                <div className="tarif-card">
                    <div className="tarif-left">
                        <h2>Basic</h2>
                    </div>
                    <div className="tarif-features">
                        <p>No ads</p>
                        <p>Offline music</p>
                        <p>High quality audio</p>
                    </div>
                    <div className="tarif-right">
                        <p className="price">4.99$</p>
                        <button className="button">Choose</button>
                    </div>
                </div>

                <div className="tarif-card">
                    <div className="tarif-left">
                        <h2>Premium</h2>
                    </div>
                    <div className="tarif-features">
                        <p>High quality audio</p>
                        <p>No ads</p>
                        <p>Offline downloads</p>
                    </div>
                    <div className="tarif-right">
                        <p className="price">9.99$</p>
                        <button className="button">Choose</button>
                    </div>
                </div>

                <div className="tarif-card">
                    <div className="tarif-left">
                        <h2>Family</h2>
                    </div>
                    <div className="tarif-features">
                        <p>6 accounts</p>
                        <p>Premium features</p>
                        <p>Parental control</p>
                    </div>
                    <div className="tarif-right">
                        <p className="price">14.99$</p>
                        <button className="button">Choose</button>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default Tarif;