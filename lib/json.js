module.exports = async (stream, response) => {
  try {
    let count = 0;
    for await (const record of stream) {
      if (count === 0) {
        // TODO: add some headers here that describe the data
        // (e.g. data headers, what level the records are at)
        response.write("[");
      } else response.write(",");

      response.write(JSON.stringify(record));
      count += 1;
    }

    response.write("]");
    return response.end();
  } catch (e) {
    // TODO: more helpful error messages
    console.error(e);
    throw e;
  }
};
