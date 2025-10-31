let sentence = prompt("Enter a sentence:");

    let input = prompt("Input substring you want to check:");

    let count = 0;
    let message = "";

    let wordToReplace = prompt("Enter word you want to replace:");
    let replacingWord = prompt("Enter the word you want to replace with:");
    let replacedSen = "";

    // Count number of words
    if (sentence && sentence.trim() !== "") {
      let words = sentence.trim().split(/\s+/); // splits by any whitespace
      count = words.length;

      // Check presence of substring
      if (sentence.includes(input)) {
        message = `Yes, input sentence has '${input}' in it.`;
      } else {
        message = `No, input sentence does not have '${input}' in it.`;
      }

      // Replace word
      replacedSen = sentence.replace(wordToReplace, replacingWord);
    } else {
      count = 0;
      message = "Please pass a sentence first.";
      replacedSen = "";
    }

    // Display output
    let Output = `No. of Words: ${count}<br>Sentence with Replaced Word: ${replacedSen}<br>${message}`;
    document.getElementById("output").innerHTML = Output;