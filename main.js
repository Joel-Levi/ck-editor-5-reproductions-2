import { ClassicEditor, Essentials, Paragraph, Bold, Italic } from 'ckeditor5';
import 'ckeditor5/ckeditor5.css';

const lines = Array.from({ length: 40 }, (_, i) => `<p>Line ${i + 1}</p>`).join('');

window.editor = await ClassicEditor.create(document.querySelector('#editor'), {
	licenseKey: 'GPL',
	plugins: [Essentials, Paragraph, Bold, Italic],
	toolbar: ['undo', 'redo', '|', 'bold', 'italic'],
	initialData: lines,
});
