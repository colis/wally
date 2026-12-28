const path = require('path');
const CopyPlugin = require('copy-webpack-plugin');
const WebpackBar = require('webpackbar');

const isProduction = 'production' === process.env.NODE_ENV;

module.exports = {
	mode: process.env.NODE_ENV,
	experiments: {
		css: true,
	},
	entry: {
		style: path.resolve(process.cwd(), './assets/sass/style.scss'),
		'editor-style': path.resolve(
			process.cwd(),
			'./assets/sass/editor-style.scss',
		),
	},
	output: {
		path: path.resolve(process.cwd(), './dist/'),
		filename: 'js/[name].js',
		cssFilename: 'css/[name].css',
		cssChunkFilename: '[id].css',
	},
	stats: {
		all: false,
		errors: true,
		modules: true,
		warnings: true,
		assets: true,
		errorDetails: true,
		excludeAssets: /\.(jpe?g|png|gif|svg|ttf|woff|woff2)$/i,
		moduleTrace: true,
		performance: true,
	},
	plugins: [
		// Copy static assets to the `dist` folder.
		new CopyPlugin({
			patterns: [
				{
					from: '**/*.{js, jpg,jpeg,png,gif,svg,eot,ttf,woff,woff2}',
					to: '[path][name][ext]',
					context: path.resolve(process.cwd(), './assets/'),
				},
			],
		}),
		new WebpackBar(),
	],
	module: {
		rules: [
			{
				test: /\.scss$/,
				include: path.resolve(process.cwd(), './assets/sass/'),
				type: 'css',
				// CopyWebpackPlugin handles local assets referenced by stylesheets.
				parser: { url: false },
				use: [
					{
						loader: 'sass-loader',
						options: {
							sassOptions: {
								sourceMap: !isProduction,
							},
						},
					},
				],
			},
		],
	},
	resolve: {
		extensions: ['.js', '.scss'],
	},
};
