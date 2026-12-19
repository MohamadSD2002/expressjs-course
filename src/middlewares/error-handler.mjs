export default (error, req, res, next) => {
  console.log(error);

  const status = error.status || 500;
  3;

  let content,
    stack = "";

  if (process.env.NODE_ENV === "development") {
    content = error.message;
    stack = error.stack;
  } else {
    content = error.status < 500 ? error.message : "Server Error";
    stack = error.status < 500 ? error.message : "";
  }

  console.log(process.env.NODE_ENV);

  res.status(status).render("error", {
    title: `Error ${status}`,
    content,
    stack,
  });
};
