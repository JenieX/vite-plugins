const developerTemplate = `
fetch('http://localhost:1017/bundle/{user-js}/')
  .then(async (response) => response.text())
  .then(async (responseText) => {
    const scripts = JSON.parse(responseText);
    // console.log(scripts);

    for (const script of scripts) {
      eval(script);
    }
  });
`;

export { developerTemplate };
