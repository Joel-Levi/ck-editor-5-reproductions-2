/**
 * This configuration was generated using the CKEditor 5 Builder. You can modify it anytime using this link:
 * https://ckeditor.com/ckeditor-5/builder/#installation/NodgNARATAdCMEYKQMwgBwAYBs2GYE51spssBWAFnKik0vWQgFMA7ZTMYBMTzn/gF1I6SikwATbOQiCgA===
 */

import { ClassicEditor, AutoLink, Autosave, Essentials, ImageBlock, ImageToolbar, Link, LinkImage, Paragraph } from 'ckeditor5';

import 'ckeditor5/ckeditor5.css';

import './style.css';

/**
 * Create a free account with a trial: https://portal.ckeditor.com/checkout?plan=free
 */
const LICENSE_KEY = 'GPL'; // or <YOUR_LICENSE_KEY>.

const editorConfig = {
	toolbar: {
		items: ['undo', 'redo', '|', 'link'],
		shouldNotGroupWhenFull: false
	},
	plugins: [AutoLink, Autosave, Essentials, ImageBlock, ImageToolbar, Link, LinkImage, Paragraph],
	image: {
		toolbar: []
	},
	licenseKey: LICENSE_KEY,
	link: {
		addTargetToExternalLinks: true,
		defaultProtocol: 'https://',
		decorators: {
			toggleDownloadable: {
				mode: 'manual',
				label: 'Downloadable',
				attributes: {
					download: 'file'
				}
			}
		}
	},
	placeholder: 'Type or paste your content here!'
};

ClassicEditor.create(document.querySelector('#editor'), editorConfig);
