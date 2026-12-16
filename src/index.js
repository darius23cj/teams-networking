var teams = [
  {
    group: "Group 1",
    members: "Darius, Nicolae, Flaviu",
    name: "Demo",
    url: "https://github.com/darius23cj/teams-networking"
  },
  {
    group: "Group 2",
    members: "Adela, Vlad, Andreea",
    name: "Demo",
    url: "https://github.com/darius23cj/teams-networking"
  }
];

function createTable() {
  const tableTpl = `
    <table border="1">
        <thead>
            <tr>
                <th>Group</th>
                <th>Members</th>
                <th>Project Name</th>
                <th>Project URL</th>
            </tr>
        </thead>
        <tbody>
        </tbody>
    </table>
  `;
  document.body.innerHTML = tableTpl;
}

function inputData() {
  console.table(teams);

  const r = teams.map(team => {
    const row = `<tr>
      <td>${team.group}</td>
      <td>${team.members}</td>
      <td>${team.name}</td>
      <td>${team.url}</td>
    </tr>`;
    return row;
  });
  console.info(r);

  document.querySelector("tbody").innerHTML = r.join("");
}

createTable();
inputData();
