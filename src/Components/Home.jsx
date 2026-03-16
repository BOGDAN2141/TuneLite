import React from "react";

const Home = () => {
    return (
        <div className="container home" id="Home">
            <div className="home-content">
                <h1>Слушай без <span className="highlight">границ</span></h1>
                <p>Миллионы треков, подкастов и плейлистов. Бесплатно.</p>
                <div className="home-buttons">
                    <a href="/music" className="button button-primary">Начать слушать</a>
                    <a href="/tarif" className="button button-outline">Смотреть тарифы</a>
                </div>
                <div className="home-stats">
                    <div className="stat-item">
                        <span className="stat-number">80M+</span>
                        <span className="stat-label">треков</span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-number">4M+</span>
                        <span className="stat-label">подкастов</span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-number">500M+</span>
                        <span className="stat-label">слушателей</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;