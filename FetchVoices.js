

async function fetchElevenLabsVoices() {
  const API_KEY = "your_elevenlabs_API_key";
  
  try {
    const response = await fetch("https://api.elevenlabs.io/v1/voices", {
      method: "GET",
      headers: {
        "Accept": "application/json",
        "xi-api-key": API_KEY
      }
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    

    const formattedVoices = data.voices.map(voice => {
      return {
        id: voice.voice_id,
        name: voice.name
      };
    });
    
    console.log("Available voices:");
    console.log(JSON.stringify(formattedVoices, null, 2));
    
    return formattedVoices;
  } catch (error) {
    console.error("Error fetching voices:", error);
    return [];
  }
}

fetchElevenLabsVoices();