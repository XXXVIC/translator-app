document.addEventListener('DOMContentLoaded', () => {

    const input = document.querySelector('#input');
    const translateBtn = document.querySelector('#translateBtn');
    const output = document.querySelector('#output');

    async function translateText() {
        try {
            const text = input.value.trim();

            if (!text) {
                output.textContent = "Введіть текст 😅";
                return;
            }

            const safeText = encodeURIComponent(text);
            const email = "test@example.com";

            const url = `https://api.mymemory.translated.net/get?q=${safeText}&langpair=uk|en&de=${email}`;

            const response = await fetch(url);
            const data = await response.json();

            console.log(data);

            const translated = data.responseData.translatedText;

            output.textContent = translated;

        } catch (error) {
            console.error("Помилка:", error);
            output.textContent = "Сталася помилка при перекладі 😢";
        }
    }

    translateBtn.addEventListener('click', translateText);

});