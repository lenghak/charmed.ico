import config from "@antfu/eslint-config";

export default config(
	{
		stylistic: {
			indent: "tab",
			quotes: "double",
			semi: true,
		},
		typescript: true,
	},
	{
		rules: {
			// src/defaults/*.ts association lists are compact sorted data;
			// antfu v10's reasonable-newline would expand every 4+ item array.
			"antfu/reasonable-newline": "off",
		},
	},
);
