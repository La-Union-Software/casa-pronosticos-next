
const DolarBlueWidget = () => {
    return (
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        <iframe
          style={{
            width: '320px',
            height: '260px',
            marginRight: '20px',
            borderRadius: '10px',
            boxShadow: '2px 4px 4px rgba(0, 0, 0, 0.25)',
            border: '1px solid #bcbcbc',
          }}
          src="https://dolarhoy.com/i/cotizaciones/dolar-blue"
          frameBorder="0"
        ></iframe>
        <iframe
          style={{
            width: '320px',
            height: '260px',
            borderRadius: '10px',
            boxShadow: '2px 4px 4px rgba(0, 0, 0, 0.25)',
            border: '1px solid #bcbcbc',
          }}
          src="https://dolarhoy.com/i/cotizaciones/dolar-bancos-y-casas-de-cambio"
          frameBorder="0"
        ></iframe>
      </div>
    );
  };
  
  export default DolarBlueWidget;