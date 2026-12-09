/**
 * Jest config for the tests/js browser-unit tests. @wordpress/scripts 37 runs
 * Jest only through `test-unit-jest` and no longer ships its default config, so
 * this uses the published WordPress preset (jsdom, CSS mocks, console
 * assertions) with the Babel transform scripts used to supply. Test discovery is
 * scoped to tests/js, so a run never wanders into build/ or vendor/.
 */
module.exports = {
	preset: '@wordpress/jest-preset-default',
	transform: {
		'\\.[jt]sx?$': [
			'babel-jest',
			{ presets: [ '@wordpress/babel-preset-default' ] },
		],
	},
	testMatch: [ '<rootDir>/tests/js/**/*.test.js' ],
};
