const fetchLections = async () => {
  try {
    const response = await fetch('http://10.0.2.2/lection', {
      method: 'GET',
      headers: {
        accept: 'application/json',
        'content-type': 'application/json',
        Authorization:
          'token 400f81dc962ab2a24459ab244d9556c486d7ae7dddc929fbef1fe3cd07fa9342',
        Lang_id: '1',
      },
    });
    let jsonLections = await response.json();
    console.log(jsonLections);
    if (jsonLections.data) {
      setLection(jsonLections.data);
    } else {
      alert(jsonLections.error);
    }
  } catch (error) {
    console.error(error);
  }
};

export default fetchLections;
