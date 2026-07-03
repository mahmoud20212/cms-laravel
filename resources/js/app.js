import.meta.glob(["../images/**", "../fonts/**"]);
import './bootstrap';

const editorElement = document.querySelector('#editor');

if (editorElement) {
    Promise.all([
        import('ckeditor5'),
        import('ckeditor5/ckeditor5.css'),
        import('ckeditor5/translations/ar.js'),
    ])
        .then(([ckeditorModule, _css, translationsModule]) => {
            const { ClassicEditor, Essentials, Bold, Italic, Font, Paragraph } = ckeditorModule;
            const coreTranslations = translationsModule.default;

            return ClassicEditor.create(editorElement, {
                licenseKey: 'GPL',
                contentLanguageDirection: 'rtl',
                language: {
                    ui: 'ar',
                    content: 'ar',
                },
                plugins: [Essentials, Bold, Italic, Font, Paragraph],
                toolbar: [
                    'undo', 'redo', '|', 'bold', 'italic', '|',
                    'fontSize', 'fontFamily', 'fontColor', 'fontBackgroundColor',
                ],
                translations: [coreTranslations],
            });
        })
        .catch((error) => {
            console.error('Failed to initialize CKEditor:', error);
        });
}

