const API_KEY = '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'
async function llm(userText = ''){
    const response = await fetch('https://api.openai.com/v1/responses', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${API_KEY}`
        },
        body: JSON.stringify({ 
            model: 'gpt-5',
            input: userText,
        }),
    
    });

    const data = await response.json();

     
    console.log("API Response:", data);

    const textOutput = data.output
    .flatMap((item) => item.content ?? [])
    .find((content) => content.type === 'output_text');
    return textOutput?.text ?? '';
}

//speech to voice

async function speak(text = ''){
    await fetch('https://api.openai.com/v1/audio/speech', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${API_KEY}`
        },
        body: JSON.stringify({ 
            model: 'gpt-40-mini-tts',
            input: text,
            voice: 'Marin',
            instructions: 'Speak in a cheerful, warm and natural tone.'
        }),
    
    });

//playing the audio - agent version 
    const audioBlob = await response.blob();

    const audioUrl = URL.createObjectURL(audioBlob);
    const audio = new Audio(audioUrl);
    await audio.play();

    audio.oneneded = () => URL.revokeObjectURL(audioUrl);
}

async function main(){
    //Speech to text
    const SpeechRecognition = window.SpeechRecognition;

    const speechRecognition = new SpeechRecognition();

    speechRecognition.continuous = true;
    speechRecognition.interimResults = false;
    speechRecognition.maxAlternatives = 1;

    speechRecognition.onstart = function(){
        console.log("Speech recognition started");
    };

    speechRecognition.onresult = async function(event){
        const transcript = event.results[event.results.length - 1][0].transcript.trim();
        if (!transcript) return;
        console.log("User: " , transcript);

        const textResponse = await llm(transcript);
        console.log(`Agent: ${textResponse}`);
        
        await speak(textResponse);
    };

speechRecognition.start();
} //mistake
main();