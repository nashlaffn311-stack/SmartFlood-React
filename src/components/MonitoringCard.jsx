function MonitoringCard({ item }) {
    return (
        <div className="card">
            <img
                src={`http://localhost/smartflood_sensor/uploads/${item.foto_bukti}`}
                alt=""/>
            <span className={item.status_banjir.toLowerCase()}>
                {item.status_banjir}
            </span>
            <h2>🌊 {item.lokasi_sungai}</h2>
            <h3>{item.tinggi_air} cm</h3>
            <p>{item.deskripsi} </p>
        </div>
    )
}
export default MonitoringCard;
