function Error({ statusCode }) {
  return (
    <p>
      {statusCode
        ? `Error del servidor: ${statusCode}`
        : 'Error en el cliente'}
    </p>
  );
}

Error.getInitialProps = ({ res, err }) => {
  const statusCode = res?.statusCode || err?.statusCode || 404;
  return { statusCode };
};

export default Error;