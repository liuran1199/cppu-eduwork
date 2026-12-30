window.__ModuleLoader__.load({
	id: "@eduwork/dsh-oidc",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		//#region \0rolldown/runtime.js
		var __create = Object.create;
		var __defProp = Object.defineProperty;
		var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
		var __getOwnPropNames = Object.getOwnPropertyNames;
		var __getProtoOf = Object.getPrototypeOf;
		var __hasOwnProp = Object.prototype.hasOwnProperty;
		var __copyProps = (to, from, except, desc) => {
			if (from && typeof from === "object" || typeof from === "function") for (var keys = __getOwnPropNames(from), i = 0, n = keys.length, key; i < n; i++) {
				key = keys[i];
				if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
					get: ((k) => from[k]).bind(null, key),
					enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
				});
			}
			return to;
		};
		var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(isNodeMode || !mod || !mod.__esModule || !__hasOwnProp.call(mod, "default") ? __defProp(target, "default", {
			value: mod,
			enumerable: true
		}) : target, mod));
		//#endregion
		let react = require("react");
		react = __toESM(react, 1);
		let zod = require("zod");
		let react_dom = require("react-dom");
		//#region src/client/locale.ts
		const NS = "eduwork.oidc";
		const dictionaries = {
			"zh": {
				"account.waiting": "请在浏览器中完成登录…",
				"account.cancelLogin": "取消登录",
				"account.identityDescription": "使用组织账号登录。模型服务可在设置中单独配置。",
				"account.identityConnected": "组织身份已登录",
				"account.unavailable": "企业模型服务暂时不可用",
				"account.connected": "已连接",
				"account.disconnected": "尚未连接",
				"account.description": "使用组织统一身份认证连接企业模型。密码不会进入本应用；模型请求使用登录授权。",
				"account.connecting": "正在连接…",
				"account.login": "使用企业账号登录",
				"account.checking": "正在检查…",
				"account.check": "检查连接",
				"account.logout": "退出登录",
				"account.help": "帮助",
				"account.dialog": "连接企业模型",
				"account.shortDescription": "通过组织统一身份认证连接企业模型；密码不会进入本应用。",
				"account.other": "使用其他模型",
				"account.enabled": "完成后将启用",
				"account.footerConnected": "企业模型已连接",
				"account.footerSetup": "点击设置完成登录",
				"account.useModels": "使用企业模型",
				"account.eduCategory.staff": "教职工",
				"account.eduCategory.undergraduate": "本科生",
				"account.eduCategory.graduate": "研究生",
				"managed.waiting": "请在浏览器中完成登录…",
				"managed.cancelLogin": "取消登录",
				"managed.title": "学校 / 企业服务",
				"managed.description": "已验证机构和兼容协议服务使用统一入口管理；普通 API Key 提供方继续在模型设置中管理。",
				"managed.loading": "正在读取学校 / 企业服务…",
				"managed.add": "+ 添加学校 / 企业服务",
				"managed.verified": "已验证机构",
				"managed.custom": "自定义服务",
				"managed.connected": "已连接",
				"managed.enabled": "已启用",
				"managed.disabled": "未启用",
				"managed.configure": "配置",
				"managed.enable": "启用并重载",
				"managed.login": "登录",
				"managed.refresh": "刷新状态",
				"managed.processing": "处理中…",
				"managed.profileManaged": "Enterprise Profile 管理",
				"managed.addTitle": "添加学校 / 企业服务",
				"managed.addDescription": "选择已验证机构，或填写一个兼容协议 Base URL。",
				"managed.addVerified": "添加",
				"managed.compatible": "连接兼容协议服务",
				"managed.compatibleHint": "默认从服务端发现登录、模型和能力。若元数据不完整，添加后可手动补充模型目录。",
				"managed.saveService": "保存服务",
				"managed.saving": "保存中…",
				"managed.providerID": "Provider ID",
				"managed.modelCatalog": "模型目录",
				"managed.defaultContext": "默认上下文",
				"managed.defaultOutput": "默认最大输出",
				"managed.unspecified": "未声明",
				"managed.modelCapability": "模型能力",
				"managed.readonlyModels": "该机构的模型参数由 Enterprise Profile 或发行目录管理，只读。",
				"managed.customModels": "默认自动发现；仅在服务端元数据不完整时使用手动模式。",
				"managed.automatic": "自动发现",
				"managed.manual": "手动配置",
				"managed.baseModel": "基础模型",
				"managed.context": "上下文",
				"managed.output": "最大输出",
				"managed.input": "输入",
				"managed.reasoning": "思考强度",
				"managed.decidedByService": "由服务决定",
				"managed.unsupported": "暂不支持",
				"managed.noModels": "尚未同步模型目录。完成机构登录后会自动读取，也可使用手动配置补充。",
				"managed.capabilityFallback": "服务未提供完整的能力元数据，部分模型已使用保守默认值（32768 / 4096 / 仅文本）；请管理员补全并验证模型能力。",
				"managed.model": "模型",
				"managed.remove": "删除",
				"managed.modelID": "模型 ID *",
				"managed.displayName": "显示名称",
				"managed.baseModelID": "基础模型 ID",
				"managed.contextWindow": "上下文窗口",
				"managed.maxOutput": "最大输出",
				"managed.modalities": "输入模态",
				"managed.reasoningLevels": "思考强度",
				"managed.defaultReasoning": "默认思考强度",
				"managed.supportsReasoning": "支持思考",
				"managed.addModel": "+ 添加模型",
				"managed.cancel": "取消",
				"managed.saveModels": "保存模型配置",
				"managed.close": "关闭",
				"managed.editAddress": "企业服务地址",
				"managed.editAddressHint": "修改地址会清除与旧服务绑定的本地登录状态；当前已启用时还需要重载 Runtime。",
				"managed.save": "保存修改",
				"managed.removeService": "移除服务",
				"managed.deleteService": "删除服务",
				"managed.confirmRemove": "确认从当前配置中移除？以后仍可重新添加。",
				"managed.confirmDelete": "确认永久删除这项本地配置？",
				"managed.confirm": "确认删除",
				"managed.disable": "停用并重载",
				"managed.restartNotice": "机构配置已保存。重启后会加载对应的 Provider、品牌和本地能力组合。",
				"managed.restart": "立即重启应用",
				"managed.emptyTitle": "尚未配置学校 / 企业服务",
				"managed.emptyHint": "添加只保存配置；需要使用时再显式启用。全局同时只会启用一个企业服务。",
				"managed.profileNotice": "应用从受信 Enterprise Profile 读取机构与模型目录；如需修改，请更新 Profile 后重启应用。",
				"managed.fileHint": "通过配置文件连接学校或企业服务。修改后退出应用，再重新启动。",
				"managed.openConfig": "打开配置文件",
				"managed.openExamples": "查看示例",
				"managed.configOpened": "已请求系统打开配置文件，修改后请退出并重新启动应用。",
				"managed.examplesOpened": "已请求系统打开示例目录。",
				"managed.fileFallback": "请在运行应用的电脑上打开：",
				"managed.examplesHint": "完整示例见同目录下的 examples 文件夹。",
				"managed.sourcePreset": "内置审核目录",
				"managed.sourceDiscovered": "服务端自动发现",
				"managed.sourcePending": "等待服务端同步",
				"managed.sourceManual": "本机手动配置",
				"managed.sourceProvider": "提供方声明",
				"managed.effortOff": "关闭",
				"managed.effortMinimal": "极低",
				"managed.effortLow": "低",
				"managed.effortMedium": "中",
				"managed.effortHigh": "高",
				"managed.effortExtraHigh": "极高",
				"managed.modalityText": "文本",
				"managed.modalityImage": "图片",
				"managed.modalityAudio": "音频",
				"managed.modalityVideo": "视频",
				"managed.fileModelsHint": "尚未同步模型目录。登录后将读取服务端模型；也可在配置文件中声明模型目录。",
				"managed.identityOnly": "身份登录 · 模型可自行配置",
				"managed.configurationFile": "配置文件",
				"managed.viewDetails": "查看详情",
				"managed.fileEmptyHint": "参考上方示例，在配置文件的 organizations 中填写企业信息，保存并退出后重新启动。也可以直接在模型设置中使用自己的 API Key。",
				"managed.multimodal": "多模态",
				"menu.menu": "账户菜单",
				"menu.check": "刷新账户",
				"menu.logout": "退出登录",
				"menu.login": "登录账户",
				"menu.waiting": "请在浏览器中完成登录…",
				"menu.cancel": "取消登录",
				"menu.processing": "正在处理…"
			},
			"en": {
				"account.waiting": "Complete sign-in in your browser…",
				"account.cancelLogin": "Cancel sign-in",
				"account.identityDescription": "Sign in with your organization account. Configure model services separately in settings.",
				"account.identityConnected": "Organization identity connected",
				"account.unavailable": "Enterprise model service is temporarily unavailable",
				"account.connected": "Connected",
				"account.disconnected": "Not connected",
				"account.description": "Connect with your organization account. Your password never enters the app; model requests use your sign-in authorization.",
				"account.connecting": "Connecting…",
				"account.login": "Sign in with organization",
				"account.checking": "Checking…",
				"account.check": "Check connection",
				"account.logout": "Sign out",
				"account.help": "Help",
				"account.dialog": "Connect enterprise models",
				"account.shortDescription": "Connect enterprise models through your organization identity provider. Your password never enters the app.",
				"account.other": "Use another model",
				"account.enabled": "This enables",
				"account.footerConnected": "Enterprise models connected",
				"account.footerSetup": "Open settings to connect",
				"account.useModels": "Use organization model",
				"account.eduCategory.staff": "Faculty & Staff",
				"account.eduCategory.undergraduate": "Undergraduate",
				"account.eduCategory.graduate": "Graduate",
				"managed.waiting": "Complete sign-in in your browser…",
				"managed.cancelLogin": "Cancel sign-in",
				"managed.title": "Organization services",
				"managed.description": "Manage verified organizations and compatible enterprise services here; ordinary API-key providers remain in model settings.",
				"managed.loading": "Loading organization services…",
				"managed.add": "+ Add organization service",
				"managed.verified": "Verified organization",
				"managed.custom": "Custom service",
				"managed.connected": "Connected",
				"managed.enabled": "Enabled",
				"managed.disabled": "Disabled",
				"managed.configure": "Configure",
				"managed.enable": "Enable and reload",
				"managed.login": "Sign in",
				"managed.refresh": "Refresh",
				"managed.processing": "Working…",
				"managed.profileManaged": "Enterprise Profile managed",
				"managed.addTitle": "Add organization service",
				"managed.addDescription": "Select a verified organization or enter a compatible protocol Base URL.",
				"managed.addVerified": "Add",
				"managed.compatible": "Connect a compatible service",
				"managed.compatibleHint": "Login, models, and capabilities are discovered by default. A model catalog can be supplied manually when metadata is incomplete.",
				"managed.saveService": "Save service",
				"managed.saving": "Saving…",
				"managed.providerID": "Provider ID",
				"managed.modelCatalog": "Model catalog",
				"managed.defaultContext": "Default context",
				"managed.defaultOutput": "Default output",
				"managed.unspecified": "Unspecified",
				"managed.modelCapability": "Model capabilities",
				"managed.readonlyModels": "This catalog is read-only and managed by the Enterprise Profile or distribution.",
				"managed.customModels": "Automatic discovery is preferred; use manual mode only when server metadata is incomplete.",
				"managed.automatic": "Automatic discovery",
				"managed.manual": "Manual configuration",
				"managed.baseModel": "Base model",
				"managed.context": "Context",
				"managed.output": "Max output",
				"managed.input": "Input",
				"managed.reasoning": "Reasoning effort",
				"managed.decidedByService": "Service default",
				"managed.unsupported": "Unsupported",
				"managed.noModels": "No model catalog is available yet. Sign in to discover models or configure them manually.",
				"managed.capabilityFallback": "The service did not provide complete capability metadata. Some models use conservative defaults (32768 / 4096 / text only); ask the administrator to complete and verify their capabilities.",
				"managed.model": "Model",
				"managed.remove": "Remove",
				"managed.modelID": "Model ID *",
				"managed.displayName": "Display name",
				"managed.baseModelID": "Base model ID",
				"managed.contextWindow": "Context window",
				"managed.maxOutput": "Max output",
				"managed.modalities": "Input modalities",
				"managed.reasoningLevels": "Reasoning effort",
				"managed.defaultReasoning": "Default reasoning effort",
				"managed.supportsReasoning": "Supports reasoning",
				"managed.addModel": "+ Add model",
				"managed.cancel": "Cancel",
				"managed.saveModels": "Save models",
				"managed.close": "Close",
				"managed.editAddress": "Service address",
				"managed.editAddressHint": "Changing the address clears the old local login binding and requires a Runtime reload when active.",
				"managed.save": "Save",
				"managed.removeService": "Remove service",
				"managed.deleteService": "Delete service",
				"managed.confirmRemove": "Remove this service from the current configuration?",
				"managed.confirmDelete": "Permanently delete this local configuration?",
				"managed.confirm": "Confirm",
				"managed.disable": "Disable and reload",
				"managed.restartNotice": "Configuration was saved. Reload to apply the Provider, brand, and local capabilities.",
				"managed.restart": "Restart now",
				"managed.emptyTitle": "No organization service configured",
				"managed.emptyHint": "Adding a service only saves its configuration. Enable one explicitly when needed; only one service is active at a time.",
				"managed.profileNotice": "The app reads organizations and models from a trusted Enterprise Profile. Update the Profile and restart the app to change them.",
				"managed.fileHint": "Connect an organization through the configuration file. Quit and relaunch after editing.",
				"managed.openConfig": "Open configuration file",
				"managed.openExamples": "View examples",
				"managed.configOpened": "The file was sent to your system editor. Quit and relaunch after editing.",
				"managed.examplesOpened": "The examples folder was sent to your system file manager.",
				"managed.fileFallback": "Open this file on the computer running the app: ",
				"managed.examplesHint": "Complete examples are in the examples folder beside it.",
				"managed.sourcePreset": "Reviewed catalog",
				"managed.sourceDiscovered": "Server discovery",
				"managed.sourcePending": "Awaiting discovery",
				"managed.sourceManual": "Local manual catalog",
				"managed.sourceProvider": "Provider declaration",
				"managed.effortOff": "Off",
				"managed.effortMinimal": "Minimal",
				"managed.effortLow": "Low",
				"managed.effortMedium": "Medium",
				"managed.effortHigh": "High",
				"managed.effortExtraHigh": "Extra high",
				"managed.modalityText": "Text",
				"managed.modalityImage": "Image",
				"managed.modalityAudio": "Audio",
				"managed.modalityVideo": "Video",
				"managed.fileModelsHint": "No model catalog has been synced. Sign in to discover models, or declare them in the configuration file.",
				"managed.identityOnly": "Identity sign-in · configure your own models",
				"managed.configurationFile": "Configuration file",
				"managed.viewDetails": "View details",
				"managed.fileEmptyHint": "Use the examples above to fill in organizations, save, quit and relaunch. You can also use your own API key in model settings.",
				"managed.multimodal": "Multimodal",
				"menu.menu": "Account menu",
				"menu.check": "Refresh account",
				"menu.logout": "Sign out",
				"menu.login": "Sign in",
				"menu.waiting": "Complete sign-in in your browser…",
				"menu.cancel": "Cancel sign-in",
				"menu.processing": "Working…"
			}
		};
		//#endregion
		//#region src/host/model-types.js
		const MODEL_TYPES = Object.freeze([
			"llm",
			"embedding",
			"rerank",
			"image",
			"tts",
			"unknown"
		]);
		//#endregion
		//#region src/host/typert-schemas.js
		const pkg$1 = "@eduwork/dsh-oidc";
		const profileIdSchema = zod.z.string().min(1).max(64);
		const loginIdSchema = zod.z.string().regex(/^[A-Za-z0-9_-]{32}$/);
		const reconcileOptionsSchema = zod.z.object({}).strict();
		const baseURLSchema = zod.z.string().min(1).max(2048);
		const modelCatalogModeSchema = zod.z.enum(["discovery", "manual"]);
		const configurationTargetSchema = zod.z.enum(["config", "examples"]);
		const openConfigurationResult = Object.freeze({
			mode: "strict",
			create() {
				return this.schema;
			},
			typeSymbol: `${pkg$1}#OpenConfigurationResult`,
			schema: zod.z.object({ opened: zod.z.literal(true) }).strict()
		});
		const enterpriseSelectionResult = Object.freeze({
			mode: "strict",
			create() {
				return this.schema;
			},
			typeSymbol: `${pkg$1}#EnterpriseSelectionResult`,
			schema: zod.z.object({
				changed: zod.z.boolean(),
				selection: zod.z.object({
					provider: zod.z.string(),
					model: zod.z.string(),
					reasoningEffort: zod.z.string().optional()
				}).strict().optional()
			}).strict()
		});
		const enterpriseSelectionOptionsSchema = zod.z.object({ onlyIfMissing: zod.z.boolean().optional() }).strict();
		const brandSchema = zod.z.object({
			productName: zod.z.string().optional(),
			organizationName: zod.z.string().optional(),
			mark: zod.z.string().optional(),
			logoURL: zod.z.string().optional(),
			primaryColor: zod.z.string().optional(),
			loginTitle: zod.z.string().optional(),
			loginDescription: zod.z.string().optional(),
			loginButtonLabel: zod.z.string().min(1).max(40).optional(),
			supportURL: zod.z.string().optional(),
			language: zod.z.enum([
				"auto",
				"zh-CN",
				"en"
			]).optional()
		}).strict();
		const publicProfileSchema = zod.z.object({
			id: zod.z.string(),
			displayName: zod.z.string(),
			organization: zod.z.string(),
			brand: brandSchema,
			credentialRef: zod.z.string(),
			provider: zod.z.object({
				id: zod.z.string(),
				displayName: zod.z.string(),
				models: zod.z.array(zod.z.object({
					id: zod.z.string(),
					name: zod.z.string(),
					input: zod.z.array(zod.z.enum(["text", "image"]))
				}).strict())
			}).strict().optional()
		}).strict();
		const accountSchema = zod.z.object({
			profileID: zod.z.string(),
			displayName: zod.z.string(),
			organization: zod.z.string(),
			state: zod.z.string(),
			userName: zod.z.string().optional(),
			affiliation: zod.z.string().optional(),
			eduCategory: zod.z.enum([
				"staff",
				"undergraduate",
				"graduate"
			]).optional(),
			accessExpiresAt: zod.z.string().optional(),
			credentialRef: zod.z.string(),
			credentialReady: zod.z.boolean(),
			credentialState: zod.z.string().optional(),
			capabilities: zod.z.array(zod.z.string()).optional()
		}).strict();
		const runtimeModelSchema = zod.z.object({
			id: zod.z.string().min(1).max(256),
			name: zod.z.string().max(256).optional(),
			upstreamModelID: zod.z.string().max(256).optional(),
			contextWindow: zod.z.number().int().positive().optional(),
			maxTokens: zod.z.number().int().positive().optional(),
			input: zod.z.array(zod.z.enum([
				"text",
				"image",
				"audio",
				"video"
			])).optional(),
			reasoning: zod.z.boolean().optional(),
			reasoningEfforts: zod.z.union([zod.z.literal(false), zod.z.record(zod.z.string(), zod.z.string().nullable())]).optional(),
			defaultReasoningEffort: zod.z.enum([
				"off",
				"minimal",
				"low",
				"medium",
				"high",
				"xhigh",
				"max"
			]).optional(),
			compat: zod.z.record(zod.z.string(), zod.z.unknown()).optional()
		}).strict();
		const runtimeModelsSchema = zod.z.array(runtimeModelSchema).max(128);
		const resourceModelSchema = runtimeModelSchema.extend({ type: zod.z.enum(MODEL_TYPES) });
		const resourcesResult = Object.freeze({
			mode: "strict",
			create() {
				return this.schema;
			},
			typeSymbol: `${pkg$1}#Resources`,
			schema: zod.z.object({
				profileID: zod.z.string(),
				modelSource: zod.z.string(),
				models: zod.z.array(resourceModelSchema).max(128),
				issues: zod.z.array(zod.z.string())
			}).strict()
		});
		const managementProfileSchema = zod.z.object({
			id: zod.z.string(),
			displayName: zod.z.string(),
			organization: zod.z.string(),
			baseURL: zod.z.string(),
			builtIn: zod.z.boolean(),
			configured: zod.z.boolean(),
			enabled: zod.z.boolean(),
			providerID: zod.z.string(),
			runtime: zod.z.object({
				displayName: zod.z.string(),
				modelSource: zod.z.string().optional(),
				reasoning: zod.z.string().optional(),
				defaultContextWindow: zod.z.number().int().positive().optional(),
				defaultMaxTokens: zod.z.number().int().positive().optional(),
				compat: zod.z.record(zod.z.string(), zod.z.unknown()).optional(),
				models: runtimeModelsSchema
			}).strict()
		}).strict();
		const configurationResult = Object.freeze({
			mode: "strict",
			create() {
				return this.schema;
			},
			typeSymbol: `${pkg$1}#Configuration`,
			schema: zod.z.object({
				schemaVersion: zod.z.literal("dsh-oidc/v1alpha1"),
				uiMode: zod.z.enum([
					"standard",
					"models-only",
					"external"
				]),
				profiles: zod.z.array(publicProfileSchema),
				manageProductBrand: zod.z.boolean().optional(),
				configFile: zod.z.object({
					path: zod.z.string(),
					examplesPath: zod.z.string(),
					canOpen: zod.z.boolean()
				}).strict().optional()
			}).strict()
		});
		const managementResult = Object.freeze({
			mode: "strict",
			create() {
				return this.schema;
			},
			typeSymbol: `${pkg$1}#ManagementConfiguration`,
			schema: zod.z.object({
				schemaVersion: zod.z.literal("dsh-oidc/management/v1alpha1"),
				mode: zod.z.enum(["profile", "native"]),
				activeProfileID: zod.z.string(),
				restartRequired: zod.z.boolean(),
				capabilities: zod.z.object({
					manageProfiles: zod.z.boolean(),
					manageModels: zod.z.boolean(),
					restart: zod.z.boolean()
				}).strict(),
				profiles: zod.z.array(managementProfileSchema)
			}).strict()
		});
		const restartResult = Object.freeze({
			mode: "strict",
			create() {
				return this.schema;
			},
			typeSymbol: `${pkg$1}#RestartResult`,
			schema: zod.z.object({ restarting: zod.z.literal(true) }).strict()
		});
		const accountResult = Object.freeze({
			mode: "strict",
			create() {
				return this.schema;
			},
			typeSymbol: `${pkg$1}#AccountStatus`,
			schema: accountSchema
		});
		const beginResult = Object.freeze({
			mode: "strict",
			create() {
				return this.schema;
			},
			typeSymbol: `${pkg$1}#BeginResult`,
			schema: zod.z.union([
				zod.z.object({
					mode: zod.z.literal("redirect"),
					authorizationURL: zod.z.string().url()
				}).strict(),
				zod.z.object({
					mode: zod.z.literal("completed"),
					status: accountSchema
				}).strict(),
				zod.z.object({
					mode: zod.z.literal("external"),
					loginID: loginIdSchema,
					expiresAt: zod.z.string().datetime()
				}).strict()
			])
		});
		const loginResult = Object.freeze({
			mode: "strict",
			create() {
				return this.schema;
			},
			typeSymbol: `${pkg$1}#LoginResult`,
			schema: zod.z.object({
				loginID: loginIdSchema,
				profileID: profileIdSchema,
				expiresAt: zod.z.string().datetime(),
				state: zod.z.enum([
					"pending",
					"completed",
					"cancelled",
					"expired",
					"failed"
				]),
				status: accountSchema.optional(),
				errorCode: zod.z.string().optional()
			}).strict()
		});
		function jsonParameter(name, schema, typeSymbol) {
			return Object.freeze({
				name,
				wire: name,
				source: "json",
				codec: Object.freeze({
					mode: "strict",
					create() {
						return this.schema;
					},
					typeSymbol,
					schema
				})
			});
		}
		//#endregion
		//#region src/host/typert.remote-client.js
		const pkg = "@eduwork/dsh-oidc";
		const source = {
			file: "lib/index.js",
			line: 1,
			column: 1
		};
		const profile = () => jsonParameter("profileID", profileIdSchema, `${pkg}#ProfileID`);
		const login = () => jsonParameter("loginID", loginIdSchema, `${pkg}#LoginID`);
		const options = () => jsonParameter("options", reconcileOptionsSchema, `${pkg}#ReconcileOptions`);
		const baseURL = () => jsonParameter("baseURL", baseURLSchema, `${pkg}#BaseURL`);
		const modelMode = () => jsonParameter("modelMode", modelCatalogModeSchema, `${pkg}#ModelCatalogMode`);
		const models = () => jsonParameter("models", runtimeModelsSchema, `${pkg}#RuntimeModels`);
		const descriptor = (method, parameters, result) => ({
			id: `${pkg}#oidcAccounts/${method}`,
			service: "oidcAccounts",
			namespace: "oidcAccounts",
			method,
			invocation: { kind: "direct" },
			parameters,
			result,
			sourceLocation: source
		});
		const TYPERT_REMOTE = {
			package: pkg,
			descriptors: [
				descriptor("configuration", [], configurationResult),
				descriptor("openConfiguration", [jsonParameter("target", configurationTargetSchema, `${pkg}#ConfigurationTarget`)], openConfigurationResult),
				descriptor("status", [profile()], accountResult),
				descriptor("resources", [profile()], resourcesResult),
				descriptor("begin", [profile()], beginResult),
				descriptor("loginStatus", [login()], loginResult),
				descriptor("cancelLogin", [login()], loginResult),
				descriptor("reconcile", [profile(), options()], accountResult),
				descriptor("selectEnterpriseModel", [profile(), jsonParameter("options", enterpriseSelectionOptionsSchema, `${pkg}#EnterpriseSelectionOptions`)], enterpriseSelectionResult),
				descriptor("logout", [profile()], accountResult),
				descriptor("management", [], managementResult),
				descriptor("activate", [profile()], managementResult),
				descriptor("configure", [profile()], managementResult),
				descriptor("addCustom", [baseURL()], managementResult),
				descriptor("updateCustom", [profile(), baseURL()], managementResult),
				descriptor("removeProfile", [profile()], managementResult),
				descriptor("configureModels", [
					profile(),
					modelMode(),
					models()
				], managementResult),
				descriptor("restart", [], restartResult)
			]
		};
		//#endregion
		//#region src/client/presentation.js
		function cleanText(value) {
			return typeof value === "string" ? value.trim() : "";
		}
		function accountUserName(status) {
			return cleanText(status?.userName);
		}
		function accountOrganization(profile) {
			return cleanText(profile?.brand?.organizationName) || cleanText(profile?.organization);
		}
		function accountAffiliation(status) {
			return cleanText(status?.affiliation);
		}
		function accountEduCategory(status) {
			const category = cleanText(status?.eduCategory);
			return [
				"staff",
				"undergraduate",
				"graduate"
			].includes(category) ? category : "";
		}
		function accountStatusLine(profile, statusLabel, userName = "", affiliation = "", eduCategoryLabel = "") {
			const organization = [cleanText(affiliation) || accountOrganization(profile), cleanText(eduCategoryLabel)].filter(Boolean).join(" · ");
			const label = cleanText(statusLabel);
			if (!label) return organization;
			return userName && organization ? `${organization} · ${label}` : label;
		}
		const reasoningEffortOrder = Object.freeze([
			"off",
			"minimal",
			"low",
			"medium",
			"high",
			"xhigh",
			"max"
		]);
		function formatModelCapacity(value) {
			if (!Number.isFinite(value) || value <= 0) return "";
			if (value >= 1e6 && value % 1e6 === 0) return `${value / 1e6}M`;
			if (value >= 1024 && value % 1024 === 0) return `${value / 1024}K`;
			return Number(value).toLocaleString();
		}
		function modelCapabilitySummary(model = {}, provider = {}) {
			const input = Array.isArray(model.input) && model.input.length > 0 ? model.input : ["text"];
			const efforts = model.reasoningEfforts && typeof model.reasoningEfforts === "object" ? Object.keys(model.reasoningEfforts).sort((left, right) => {
				const leftRank = reasoningEffortOrder.indexOf(left);
				const rightRank = reasoningEffortOrder.indexOf(right);
				return (leftRank < 0 ? reasoningEffortOrder.length : leftRank) - (rightRank < 0 ? reasoningEffortOrder.length : rightRank) || left.localeCompare(right);
			}) : [];
			return {
				id: cleanText(model.id),
				name: cleanText(model.name) || cleanText(model.id),
				upstreamModelID: cleanText(model.upstreamModelID),
				contextWindow: formatModelCapacity(model.contextWindow || provider.defaultContextWindow),
				maxTokens: formatModelCapacity(model.maxTokens || provider.defaultMaxTokens),
				input,
				reasoningSupported: model.reasoning !== false && model.reasoningEfforts !== false,
				reasoningEfforts: model.reasoning === false || model.reasoningEfforts === false ? [] : efforts,
				defaultReasoningEffort: model.reasoning === false || model.reasoningEfforts === false ? "" : cleanText(model.defaultReasoningEffort),
				multimodal: input.some((value) => value !== "text")
			};
		}
		function runtimeModelDraft(model = {}) {
			const existing = cleanText(model.id) !== "";
			return {
				id: cleanText(model.id),
				name: cleanText(model.name) || cleanText(model.id),
				upstreamModelID: cleanText(model.upstreamModelID),
				contextWindow: model.contextWindow ? String(model.contextWindow) : "",
				maxTokens: model.maxTokens ? String(model.maxTokens) : "",
				input: Array.isArray(model.input) && model.input.length > 0 ? [...model.input] : ["text"],
				compat: model.compat && typeof model.compat === "object" && !Array.isArray(model.compat) ? { ...model.compat } : {},
				reasoningSupported: existing ? model.reasoning !== false && model.reasoningEfforts !== false : false,
				reasoning: model.reasoningEfforts && typeof model.reasoningEfforts === "object" ? Object.keys(model.reasoningEfforts) : [],
				defaultReasoningEffort: cleanText(model.defaultReasoningEffort)
			};
		}
		function serializeRuntimeModelDraft(draft) {
			const id = cleanText(draft?.id);
			if (!id) throw new Error("Model ID is required");
			const positiveInteger = (value, label) => {
				if (cleanText(String(value ?? "")) === "") return void 0;
				const parsed = Number(value);
				if (!Number.isInteger(parsed) || parsed <= 0) throw new Error(`${label} must be a positive integer`);
				return parsed;
			};
			const input = [...new Set((Array.isArray(draft.input) ? draft.input : []).filter((value) => [
				"text",
				"image",
				"audio",
				"video"
			].includes(value)))];
			if (input.length === 0) input.push("text");
			const efforts = [...new Set(Array.isArray(draft.reasoning) ? draft.reasoning : [])].filter((level) => reasoningEffortOrder.includes(level)).sort((left, right) => reasoningEffortOrder.indexOf(left) - reasoningEffortOrder.indexOf(right));
			const reasoningSupported = draft.reasoningSupported !== false;
			const defaultReasoningEffort = cleanText(draft.defaultReasoningEffort);
			if (defaultReasoningEffort && !efforts.includes(defaultReasoningEffort)) throw new Error("Default reasoning effort must be one of the selected reasoning efforts");
			const compat = draft.compat && typeof draft.compat === "object" && !Array.isArray(draft.compat) ? { ...draft.compat } : {};
			if (reasoningSupported) compat.supportsReasoningEffort = efforts.length > 0;
			else delete compat.supportsReasoningEffort;
			const contextWindow = positiveInteger(draft.contextWindow, "Context window");
			const maxTokens = positiveInteger(draft.maxTokens, "Maximum output");
			return {
				id,
				name: cleanText(draft.name) || id,
				...cleanText(draft.upstreamModelID) ? { upstreamModelID: cleanText(draft.upstreamModelID) } : {},
				...contextWindow === void 0 ? {} : { contextWindow },
				...maxTokens === void 0 ? {} : { maxTokens },
				input,
				...!reasoningSupported ? { reasoning: false } : {},
				...reasoningSupported && efforts.length > 0 ? { reasoningEfforts: Object.fromEntries(efforts.map((level) => [level, level])) } : {},
				...reasoningSupported && defaultReasoningEffort ? { defaultReasoningEffort } : {},
				...Object.keys(compat).length === 0 ? {} : { compat }
			};
		}
		//#endregion
		//#region src/client/login-flow.js
		const wait = (ms, signal) => new Promise((resolve) => {
			const stop = () => {
				clearTimeout(timer);
				signal?.removeEventListener("abort", stop);
				resolve();
			};
			const timer = setTimeout(stop, ms);
			signal?.addEventListener("abort", stop, { once: true });
			if (signal?.aborted) stop();
		});
		/**
		* Browser navigation is kept for Web; desktop never navigates its renderer to the IdP.
		* @param {any} service
		* @param {string} profileID
		* @param {{signal?: AbortSignal, onPending?: (pending: boolean) => void, redirect?: (url: string) => void, interval?: number}} options
		*/
		async function signIn(service, profileID, { signal, onPending = (pending = false) => {}, redirect = (url) => window.location.assign(url), interval = 1e3 } = {}) {
			const result = await service.begin(profileID);
			if (result.mode === "redirect") {
				if (!signal?.aborted) redirect(result.authorizationURL);
				return service.status(profileID);
			}
			if (result.mode === "completed") return result.status;
			if (result.mode !== "external") throw new Error("Unsupported organization sign-in response");
			const expires = Math.min(Date.parse(result.expiresAt), Date.now() + 6e5);
			let completed = false;
			onPending(true);
			try {
				while (!signal?.aborted && Number.isFinite(expires) && Date.now() < expires) {
					const next = await service.loginStatus(result.loginID);
					if (next.state === "completed") {
						completed = true;
						return next.status;
					}
					if (next.state === "cancelled") return service.status(profileID);
					if (next.state === "failed") {
						const message = ["gateway_callback_issuer_missing", "gateway_callback_issuer_invalid"].includes(next.errorCode) ? "The authentication response does not match the sign-in configuration. Contact your administrator before trying again." : next.errorCode === "oidc_id_token_time_invalid" ? "The sign-in token failed its time check. Enable automatic date and time in system settings, synchronize your clock, and sign in again. If this continues, contact your administrator." : "Organization sign-in did not complete. Please try again.";
						throw Object.assign(new Error(message), { code: next.errorCode });
					}
					if (next.state === "expired") break;
					await wait(interval, signal);
				}
				if (signal?.aborted) {
					await service.cancelLogin(result.loginID);
					completed = true;
					return service.status(profileID);
				}
				throw Object.assign(/* @__PURE__ */ new Error("Organization sign-in expired. Please try again."), { code: "oidc_login_expired" });
			} finally {
				if (!completed) await service.cancelLogin(result.loginID).catch(() => {});
				onPending(false);
			}
		}
		//#endregion
		//#region src/client/use-sign-in.ts
		function useSignIn(service) {
			const controller = (0, react.useRef)(null);
			const [pending, setPending] = (0, react.useState)(false);
			(0, react.useEffect)(() => () => {
				controller.current?.abort();
			}, []);
			return {
				pending,
				cancel: () => controller.current?.abort(),
				begin: async (profileID) => {
					controller.current?.abort();
					const current = new AbortController();
					controller.current = current;
					return signIn(service, profileID, {
						signal: current.signal,
						onPending: (value) => setPending(Boolean(value))
					});
				}
			};
		}
		//#endregion
		//#region src/client/managed-provider.ts
		const h$2 = react.default.createElement;
		const border$1 = "var(--dsw-alias-border-l2, #e8d9d2)";
		const textPrimary = "var(--dsw-alias-label-primary, #231a17)";
		const textSecondary = "var(--dsw-alias-label-secondary, #75635c)";
		const textTertiary = "var(--dsw-alias-label-tertiary, #8a766f)";
		const background = "var(--dsw-alias-bg-layer-1, #fffdfb)";
		const buttonStyle = Object.freeze({
			border: `1px solid ${border$1}`,
			borderRadius: 9,
			padding: "8px 12px",
			background,
			color: textPrimary,
			cursor: "pointer",
			fontSize: 13
		});
		const panelStyle = Object.freeze({
			position: "fixed",
			inset: 0,
			zIndex: 1e4,
			display: "grid",
			placeItems: "center",
			padding: 20,
			background: "rgba(32, 24, 21, .30)",
			backdropFilter: "blur(4px)",
			boxSizing: "border-box"
		});
		const cardStyle = Object.freeze({
			width: "min(760px, calc(100vw - 40px))",
			maxHeight: "calc(100vh - 48px)",
			overflow: "auto",
			border: `1px solid ${border$1}`,
			borderRadius: 16,
			background,
			color: textPrimary,
			boxShadow: "0 22px 70px rgba(61, 35, 31, .18)",
			padding: 22,
			fontFamily: "system-ui, sans-serif",
			boxSizing: "border-box"
		});
		function ManagedProviderCard({ t, service, configuration }) {
			const sourceLabel = (value) => ({
				preset: t("managed.sourcePreset"),
				discovered: t("managed.sourceDiscovered"),
				discovery: t("managed.sourcePending"),
				manual: t("managed.sourceManual"),
				profile: t("managed.profileManaged")
			})[value] || t("managed.sourceProvider");
			const capabilityLabel = (value) => ({
				off: t("managed.effortOff"),
				minimal: t("managed.effortMinimal"),
				low: t("managed.effortLow"),
				medium: t("managed.effortMedium"),
				high: t("managed.effortHigh"),
				xhigh: t("managed.effortExtraHigh"),
				max: "Max"
			})[value] || value;
			const modalityLabel = (value) => ({
				text: t("managed.modalityText"),
				image: t("managed.modalityImage"),
				audio: t("managed.modalityAudio"),
				video: t("managed.modalityVideo")
			})[value] || value;
			const [management, setManagement] = (0, react.useState)(null);
			const [statuses, setStatuses] = (0, react.useState)({});
			const [busy, setBusy] = (0, react.useState)(false);
			const [error, setError] = (0, react.useState)("");
			const [notice, setNotice] = (0, react.useState)("");
			const [resourceIssues, setResourceIssues] = (0, react.useState)([]);
			const [addOpen, setAddOpen] = (0, react.useState)(false);
			const [baseURL, setBaseURL] = (0, react.useState)("");
			const [detailID, setDetailID] = (0, react.useState)("");
			const [editBaseURL, setEditBaseURL] = (0, react.useState)("");
			const [removeConfirmID, setRemoveConfirmID] = (0, react.useState)("");
			const [editingModels, setEditingModels] = (0, react.useState)(false);
			const [modelDrafts, setModelDrafts] = (0, react.useState)([]);
			const [restartRequired, setRestartRequired] = (0, react.useState)(false);
			const accent = configuration.profiles[0]?.brand?.primaryColor || "var(--dsw-alias-state-business-primary, #9f2636)";
			const primaryStyle = {
				...buttonStyle,
				background: accent,
				borderColor: accent,
				color: "white",
				fontWeight: 650
			};
			const inputStyle = {
				boxSizing: "border-box",
				width: "100%",
				height: 36,
				border: `1px solid ${border$1}`,
				borderRadius: 8,
				padding: "0 10px",
				background,
				color: textPrimary
			};
			const loadStatuses = async (next) => {
				const rows = await Promise.all(next.profiles.filter((profile) => profile.enabled).map(async (profile) => {
					try {
						return [profile.id, await service.status(profile.id)];
					} catch {
						return [profile.id, null];
					}
				}));
				setStatuses(Object.fromEntries(rows.map(([id]) => [id, service.accountSnapshot(id)])));
			};
			const refreshResources = async (id) => {
				if (service.accountSnapshot(id)?.credentialReady) {
					const result = await service.resources(id);
					setResourceIssues(Array.isArray(result?.issues) ? result.issues : []);
				}
			};
			const refresh = async () => {
				const next = await service.management();
				setManagement(next);
				setRestartRequired(next.restartRequired === true);
				await loadStatuses(next);
				for (const profile of next.profiles.filter((row) => row.enabled)) refreshResources(profile.id).then(() => {
					service.management().then(setManagement).catch(() => {});
				}).catch(() => {});
				return next;
			};
			(0, react.useEffect)(() => {
				refresh().catch((cause) => setError(cause?.message || String(cause)));
			}, []);
			(0, react.useEffect)(() => service.subscribeAccounts((id) => {
				const status = service.accountSnapshot(id);
				setStatuses((current) => ({
					...current,
					[id]: status
				}));
				refreshResources(id).catch(() => {});
			}), [service]);
			const run = async (operation, message = "") => {
				setBusy(true);
				setError("");
				setNotice("");
				try {
					const result = await operation();
					if (result?.profiles) {
						setManagement(result);
						setRestartRequired(result.restartRequired === true);
						await loadStatuses(result);
					} else if (result?.profileID) {
						setStatuses((current) => ({
							...current,
							[result.profileID]: service.accountSnapshot(result.profileID)
						}));
						await refreshResources(result.profileID);
						setManagement(await service.management());
					}
					if (message) setNotice(message);
					return result;
				} catch (cause) {
					setError(cause?.message || String(cause));
					return null;
				} finally {
					setBusy(false);
				}
			};
			const login = useSignIn(service);
			const signIn = (profileID) => run(() => login.begin(profileID));
			const connect = (profileID) => signIn(profileID);
			if (!management) return h$2("p", { style: {
				margin: "18px 0",
				color: textSecondary,
				fontSize: 12
			} }, t("managed.loading"));
			const canManageProfiles = !configuration.configFile && management.capabilities.manageProfiles === true;
			const canManageModels = !configuration.configFile && management.capabilities.manageModels === true;
			const noModelsNotice = configuration.configFile ? t("managed.fileModelsHint") : t("managed.noModels");
			const canRestart = management.capabilities.restart === true;
			const detail = management.profiles.find((profile) => profile.id === detailID) ?? null;
			const configured = management.profiles.filter((profile) => profile.configured);
			const available = management.profiles.filter((profile) => !profile.configured && profile.builtIn);
			const openDetail = (profile) => {
				setDetailID(profile.id);
				setEditBaseURL(profile.baseURL);
				setRemoveConfirmID("");
				setEditingModels(false);
				setModelDrafts((profile.runtime?.models ?? []).map(runtimeModelDraft));
			};
			const enable = (id) => run(async () => {
				const result = await service.activate(id);
				if (canRestart) await service.restart();
				return result;
			});
			const disable = () => run(async () => {
				const result = await service.activate("");
				if (canRestart) await service.restart();
				return result;
			});
			const addCustom = async (event) => {
				event.preventDefault();
				if (await run(() => service.addCustom(baseURL))) {
					setBaseURL("");
					setAddOpen(false);
				}
			};
			const updateCustom = async (event) => {
				event.preventDefault();
				if ((await run(() => service.updateCustom(detail.id, editBaseURL)))?.restartRequired) setRestartRequired(true);
			};
			const removeProfile = async (profile) => {
				const result = await run(() => service.removeProfile(profile.id));
				if (!result) return;
				setDetailID("");
				setRemoveConfirmID("");
				if (profile.enabled && result.restartRequired && canRestart) await service.restart();
			};
			const updateDraft = (index, patch) => setModelDrafts((current) => current.map((draft, candidate) => candidate === index ? {
				...draft,
				...patch
			} : draft));
			const toggleDraft = (index, field, value) => setModelDrafts((current) => current.map((draft, candidate) => {
				if (candidate !== index) return draft;
				const values = Array.isArray(draft[field]) ? draft[field] : [];
				return {
					...draft,
					[field]: values.includes(value) ? values.filter((entry) => entry !== value) : [...values, value]
				};
			}));
			const saveModels = async (event) => {
				event.preventDefault();
				if (await run(() => service.configureModels(detail.id, "manual", modelDrafts.map(serializeRuntimeModelDraft)))) setEditingModels(false);
			};
			const useDiscovery = async () => {
				if (await run(() => service.configureModels(detail.id, "discovery", []))) {
					setEditingModels(false);
					setModelDrafts([]);
				}
			};
			const providerCards = configured.length > 0 ? h$2("div", { style: {
				display: "grid",
				gap: 10
			} }, ...configured.map((profile) => {
				const status = statuses[profile.id];
				const connected = profile.enabled && status?.state === "connected";
				const modelBadges = !profile.providerID ? [h$2("span", {
					key: "identity",
					style: {
						color: textSecondary,
						fontSize: 11
					}
				}, t("managed.identityOnly"))] : profile.runtime.models.length > 0 ? profile.runtime.models.map((model) => h$2("code", {
					key: model.id,
					style: {
						borderRadius: 6,
						padding: "3px 7px",
						background: "var(--dsw-alias-bg-layer-2, #f6f1ee)",
						color: textSecondary,
						fontSize: 11
					}
				}, model.id)) : [h$2("span", {
					key: "empty",
					style: {
						color: textTertiary,
						fontSize: 11
					}
				}, noModelsNotice)];
				return h$2("article", {
					key: profile.id,
					style: {
						border: `1px solid ${profile.enabled ? accent : border$1}`,
						borderRadius: 13,
						background,
						padding: 15
					}
				}, h$2("div", { style: {
					display: "flex",
					justifyContent: "space-between",
					alignItems: "flex-start",
					gap: 16
				} }, h$2("div", { style: { minWidth: 0 } }, h$2("div", { style: {
					display: "flex",
					alignItems: "center",
					gap: 7,
					flexWrap: "wrap"
				} }, h$2("strong", { style: { fontSize: 15 } }, profile.displayName), h$2("span", { style: {
					borderRadius: 999,
					padding: "2px 7px",
					background: "var(--dsw-alias-bg-layer-2, #eef1f6)",
					color: textSecondary,
					fontSize: 11
				} }, configuration.configFile ? t("managed.configurationFile") : profile.builtIn ? t("managed.verified") : t("managed.custom")), h$2("span", { style: {
					borderRadius: 999,
					padding: "2px 7px",
					border: `1px solid ${connected ? "var(--dsw-alias-state-success-primary, #357a55)" : border$1}`,
					color: connected ? "var(--dsw-alias-state-success-primary, #357a55)" : profile.enabled ? accent : textTertiary,
					fontSize: 11
				} }, connected ? t("managed.connected") : profile.enabled ? t("managed.enabled") : t("managed.disabled"))), h$2("div", { style: {
					marginTop: 6,
					color: textSecondary,
					fontSize: 11,
					overflowWrap: "anywhere"
				} }, profile.baseURL), h$2("div", { style: {
					display: "flex",
					gap: 6,
					marginTop: 8,
					flexWrap: "wrap"
				} }, ...modelBadges)), h$2("div", { style: {
					display: "flex",
					gap: 7,
					flex: "none",
					flexWrap: "wrap",
					justifyContent: "flex-end"
				} }, h$2("button", {
					type: "button",
					disabled: busy,
					style: buttonStyle,
					onClick: () => openDetail(profile)
				}, canManageProfiles || canManageModels ? t("managed.configure") : t("managed.viewDetails")), canManageProfiles && !profile.enabled && h$2("button", {
					type: "button",
					disabled: busy,
					style: primaryStyle,
					onClick: () => enable(profile.id)
				}, t("managed.enable")), profile.enabled && !restartRequired && !connected && h$2("button", {
					type: "button",
					disabled: busy,
					style: primaryStyle,
					onClick: () => connect(profile.id)
				}, busy ? t("managed.processing") : t("managed.login")), profile.enabled && !restartRequired && connected && h$2("button", {
					type: "button",
					disabled: busy,
					style: buttonStyle,
					onClick: () => run(() => service.reconcile(profile.id, {}))
				}, t("managed.refresh")))));
			})) : h$2("div", { style: {
				padding: 18,
				border: `1px dashed ${border$1}`,
				borderRadius: 13,
				background
			} }, h$2("strong", { style: {
				display: "block",
				fontSize: 14
			} }, t("managed.emptyTitle")), h$2("p", { style: {
				margin: "6px 0 0",
				color: textSecondary,
				fontSize: 12,
				lineHeight: 1.55
			} }, configuration.configFile ? t("managed.fileEmptyHint") : t("managed.emptyHint")));
			const addDialog = addOpen && h$2("div", {
				style: panelStyle,
				onMouseDown: (event) => {
					if (event.target === event.currentTarget && !busy) setAddOpen(false);
				}
			}, h$2("div", {
				role: "dialog",
				"aria-modal": "true",
				"aria-label": t("managed.addTitle"),
				style: {
					...cardStyle,
					width: "min(660px, calc(100vw - 40px))"
				}
			}, h$2("div", { style: {
				display: "flex",
				justifyContent: "space-between",
				gap: 14
			} }, h$2("div", null, h$2("h2", { style: {
				margin: "0 0 4px",
				fontSize: 22
			} }, t("managed.addTitle")), h$2("p", { style: {
				margin: 0,
				color: textSecondary,
				fontSize: 12
			} }, t("managed.addDescription"))), h$2("button", {
				type: "button",
				disabled: busy,
				"aria-label": t("managed.close"),
				onClick: () => setAddOpen(false),
				style: buttonStyle
			}, "×")), available.length > 0 && h$2("div", { style: {
				display: "grid",
				gap: 8,
				marginTop: 18
			} }, ...available.map((profile) => h$2("article", {
				key: profile.id,
				style: {
					display: "flex",
					justifyContent: "space-between",
					gap: 14,
					border: `1px solid ${border$1}`,
					borderRadius: 11,
					padding: 13
				}
			}, h$2("div", null, h$2("strong", null, profile.displayName), h$2("div", { style: {
				marginTop: 4,
				color: textTertiary,
				fontSize: 11
			} }, profile.baseURL)), h$2("button", {
				type: "button",
				disabled: busy,
				style: primaryStyle,
				onClick: () => run(() => service.configure(profile.id)).then(() => setAddOpen(false))
			}, t("managed.addVerified"))))), h$2("form", {
				onSubmit: addCustom,
				style: {
					marginTop: 20,
					paddingTop: 17,
					borderTop: `1px solid ${border$1}`
				}
			}, h$2("strong", { style: {
				display: "block",
				fontSize: 13
			} }, t("managed.compatible")), h$2("p", { style: {
				margin: "5px 0 10px",
				color: textSecondary,
				fontSize: 12
			} }, t("managed.compatibleHint")), h$2("div", { style: {
				display: "flex",
				gap: 8
			} }, h$2("input", {
				type: "url",
				required: true,
				value: baseURL,
				placeholder: "https://ai.example.edu",
				onChange: (event) => setBaseURL(event.currentTarget.value),
				style: inputStyle
			}), h$2("button", {
				type: "submit",
				disabled: busy,
				style: primaryStyle
			}, busy ? t("managed.saving") : t("managed.saveService"))))));
			const modelEditors = modelDrafts.map((draft, index) => h$2("article", {
				key: index,
				style: {
					border: `1px solid ${border$1}`,
					borderRadius: 11,
					padding: 13
				}
			}, h$2("div", { style: {
				display: "flex",
				justifyContent: "space-between",
				marginBottom: 10
			} }, h$2("strong", null, `${t("managed.model")} ${index + 1}`), modelDrafts.length > 1 && h$2("button", {
				type: "button",
				style: buttonStyle,
				onClick: () => setModelDrafts((current) => current.filter((_, candidate) => candidate !== index))
			}, t("managed.remove"))), h$2("div", { style: {
				display: "grid",
				gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
				gap: 9
			} }, ...[
				[t("managed.modelID"), "id"],
				[t("managed.displayName"), "name"],
				[t("managed.baseModelID"), "upstreamModelID"],
				[t("managed.contextWindow"), "contextWindow"],
				[t("managed.maxOutput"), "maxTokens"]
			].map(([label, field]) => h$2("label", {
				key: field,
				style: { fontSize: 11 }
			}, label, h$2("input", {
				required: field === "id",
				value: draft[field],
				onChange: (event) => updateDraft(index, { [field]: event.currentTarget.value }),
				style: {
					...inputStyle,
					marginTop: 5
				}
			})))), h$2("div", { style: {
				marginTop: 10,
				fontSize: 11
			} }, h$2("span", { style: {
				marginRight: 10,
				color: textSecondary
			} }, t("managed.modalities")), ...[
				"text",
				"image",
				"audio",
				"video"
			].map((value) => h$2("label", {
				key: value,
				style: { marginRight: 11 }
			}, h$2("input", {
				type: "checkbox",
				checked: draft.input.includes(value),
				onChange: () => toggleDraft(index, "input", value)
			}), ` ${modalityLabel(value)}`))), h$2("div", { style: {
				marginTop: 8,
				fontSize: 11
			} }, h$2("span", { style: {
				marginRight: 10,
				color: textSecondary
			} }, t("managed.reasoningLevels")), h$2("label", { style: { marginRight: 12 } }, h$2("input", {
				type: "checkbox",
				checked: draft.reasoningSupported,
				onChange: (event) => updateDraft(index, {
					reasoningSupported: event.currentTarget.checked,
					reasoning: event.currentTarget.checked ? draft.reasoning : []
				})
			}), ` ${t("managed.supportsReasoning")}`), ...draft.reasoningSupported ? reasoningEffortOrder.map((value) => h$2("label", {
				key: value,
				style: { marginRight: 11 }
			}, h$2("input", {
				type: "checkbox",
				checked: draft.reasoning.includes(value),
				onChange: () => toggleDraft(index, "reasoning", value)
			}), ` ${capabilityLabel(value)}`)) : []), draft.reasoningSupported && draft.reasoning.length > 0 && h$2("label", { style: {
				display: "block",
				marginTop: 9,
				fontSize: 11
			} }, t("managed.defaultReasoning"), h$2("select", {
				value: draft.reasoning.includes(draft.defaultReasoningEffort) ? draft.defaultReasoningEffort : "",
				onChange: (event) => updateDraft(index, { defaultReasoningEffort: event.currentTarget.value }),
				style: {
					...inputStyle,
					marginTop: 5
				}
			}, h$2("option", { value: "" }, t("managed.decidedByService")), ...draft.reasoning.slice().sort((left, right) => reasoningEffortOrder.indexOf(left) - reasoningEffortOrder.indexOf(right)).map((value) => h$2("option", {
				key: value,
				value
			}, capabilityLabel(value)))))));
			const detailDialog = detail && h$2("div", {
				style: panelStyle,
				onMouseDown: (event) => {
					if (event.target === event.currentTarget && !busy) setDetailID("");
				}
			}, h$2("div", {
				role: "dialog",
				"aria-modal": "true",
				"aria-label": `${detail.displayName} ${t("managed.configure")}`,
				style: cardStyle
			}, h$2("div", { style: {
				display: "flex",
				justifyContent: "space-between",
				gap: 14
			} }, h$2("div", { style: { minWidth: 0 } }, h$2("h2", { style: {
				margin: "0 0 4px",
				fontSize: 22
			} }, detail.displayName), h$2("p", { style: {
				margin: 0,
				color: textSecondary,
				fontSize: 12,
				overflowWrap: "anywhere"
			} }, `${detail.organization} · ${detail.baseURL}`)), h$2("button", {
				type: "button",
				disabled: busy,
				"aria-label": t("managed.close"),
				onClick: () => setDetailID(""),
				style: buttonStyle
			}, "×")), h$2("div", { style: {
				display: "grid",
				gridTemplateColumns: "repeat(auto-fit, minmax(145px, 1fr))",
				gap: 8,
				marginTop: 17
			} }, ...[
				[t("managed.providerID"), detail.providerID],
				[t("managed.modelCatalog"), sourceLabel(detail.runtime.modelSource)],
				[t("managed.defaultContext"), modelCapabilitySummary({}, detail.runtime).contextWindow],
				[t("managed.defaultOutput"), modelCapabilitySummary({}, detail.runtime).maxTokens]
			].map(([label, value]) => h$2("div", {
				key: label,
				style: {
					border: `1px solid ${border$1}`,
					borderRadius: 9,
					padding: 10
				}
			}, h$2("span", { style: {
				display: "block",
				color: textTertiary,
				fontSize: 10
			} }, label), h$2("strong", { style: {
				display: "block",
				marginTop: 4,
				fontSize: 12
			} }, value || t("managed.unspecified"))))), canManageProfiles && !detail.builtIn && h$2("form", {
				onSubmit: updateCustom,
				style: {
					marginTop: 16,
					padding: 12,
					border: `1px solid ${border$1}`,
					borderRadius: 10
				}
			}, h$2("strong", { style: { fontSize: 12 } }, t("managed.editAddress")), h$2("p", { style: {
				margin: "4px 0 9px",
				color: textTertiary,
				fontSize: 11
			} }, t("managed.editAddressHint")), h$2("div", { style: {
				display: "flex",
				gap: 8
			} }, h$2("input", {
				type: "url",
				required: true,
				value: editBaseURL,
				onChange: (event) => setEditBaseURL(event.currentTarget.value),
				style: inputStyle
			}), h$2("button", {
				type: "submit",
				disabled: busy || editBaseURL === detail.baseURL,
				style: buttonStyle
			}, t("managed.save")))), h$2("div", { style: {
				marginTop: 20,
				display: "flex",
				justifyContent: "space-between",
				gap: 12
			} }, h$2("div", null, h$2("strong", { style: { fontSize: 14 } }, t("managed.modelCapability")), h$2("p", { style: {
				margin: "4px 0 0",
				color: textTertiary,
				fontSize: 11
			} }, canManageModels && !detail.builtIn ? t("managed.customModels") : t("managed.readonlyModels"))), canManageModels && !detail.builtIn && h$2("div", { style: {
				display: "flex",
				gap: 7
			} }, h$2("button", {
				type: "button",
				disabled: busy,
				style: buttonStyle,
				onClick: useDiscovery
			}, t("managed.automatic")), h$2("button", {
				type: "button",
				disabled: busy,
				style: editingModels ? primaryStyle : buttonStyle,
				onClick: () => {
					setModelDrafts(detail.runtime.models.map(runtimeModelDraft).concat(detail.runtime.models.length ? [] : [runtimeModelDraft()]));
					setEditingModels(true);
				}
			}, t("managed.manual")))), !editingModels && h$2("div", { style: {
				display: "grid",
				gap: 9,
				marginTop: 11
			} }, ...detail.runtime.models.length > 0 ? detail.runtime.models.map((model) => {
				const summary = modelCapabilitySummary(model, detail.runtime);
				return h$2("article", {
					key: model.id,
					style: {
						border: `1px solid ${border$1}`,
						borderRadius: 11,
						padding: 13
					}
				}, h$2("div", { style: {
					display: "flex",
					gap: 8,
					flexWrap: "wrap"
				} }, h$2("strong", null, summary.name), summary.name !== summary.id && h$2("code", { style: {
					color: textTertiary,
					fontSize: 11
				} }, summary.id), summary.multimodal && h$2("span", { style: {
					color: "var(--dsw-alias-state-business-primary, #355c91)",
					fontSize: 10
				} }, t("managed.multimodal"))), h$2("div", { style: {
					display: "grid",
					gridTemplateColumns: "repeat(auto-fit, minmax(125px, 1fr))",
					gap: 8,
					marginTop: 10,
					color: textSecondary,
					fontSize: 11
				} }, summary.upstreamModelID && h$2("span", null, `${t("managed.baseModel")}：${summary.upstreamModelID}`), h$2("span", null, `${t("managed.context")}：${summary.contextWindow || t("managed.unspecified")}`), h$2("span", null, `${t("managed.output")}：${summary.maxTokens || t("managed.unspecified")}`), h$2("span", null, `${t("managed.input")}：${summary.input.map(modalityLabel).join("、")}`), h$2("span", null, `${t("managed.reasoning")}：${!summary.reasoningSupported ? t("managed.unsupported") : summary.reasoningEfforts.length ? summary.reasoningEfforts.map(capabilityLabel).join("、") : t("managed.decidedByService")}`)));
			}) : [h$2("div", {
				key: "empty",
				style: {
					border: `1px dashed ${border$1}`,
					borderRadius: 11,
					padding: 14,
					color: textTertiary,
					fontSize: 12
				}
			}, noModelsNotice)]), editingModels && h$2("form", {
				onSubmit: saveModels,
				style: { marginTop: 11 }
			}, h$2("div", { style: {
				display: "grid",
				gap: 10
			} }, ...modelEditors), h$2("div", { style: {
				display: "flex",
				justifyContent: "space-between",
				marginTop: 11
			} }, h$2("button", {
				type: "button",
				style: buttonStyle,
				onClick: () => setModelDrafts((current) => [...current, runtimeModelDraft()])
			}, t("managed.addModel")), h$2("div", { style: {
				display: "flex",
				gap: 8
			} }, h$2("button", {
				type: "button",
				style: buttonStyle,
				onClick: () => setEditingModels(false)
			}, t("managed.cancel")), h$2("button", {
				type: "submit",
				disabled: busy,
				style: primaryStyle
			}, t("managed.saveModels"))))), canManageProfiles && h$2("div", { style: {
				display: "flex",
				justifyContent: "space-between",
				gap: 10,
				marginTop: 18,
				paddingTop: 14,
				borderTop: `1px solid ${border$1}`
			} }, h$2("div", null, removeConfirmID === detail.id ? h$2("span", { style: {
				color: "var(--dsw-alias-state-error-primary, #a82332)",
				fontSize: 11
			} }, detail.builtIn ? t("managed.confirmRemove") : t("managed.confirmDelete")) : h$2("button", {
				type: "button",
				disabled: busy,
				style: {
					...buttonStyle,
					color: "var(--dsw-alias-state-error-primary, #a82332)"
				},
				onClick: () => setRemoveConfirmID(detail.id)
			}, detail.builtIn ? t("managed.removeService") : t("managed.deleteService")), removeConfirmID === detail.id && h$2("span", { style: { marginLeft: 8 } }, h$2("button", {
				type: "button",
				style: buttonStyle,
				onClick: () => setRemoveConfirmID("")
			}, t("managed.cancel")), h$2("button", {
				type: "button",
				style: {
					...primaryStyle,
					marginLeft: 6
				},
				onClick: () => removeProfile(detail)
			}, t("managed.confirm")))), detail.enabled ? h$2("button", {
				type: "button",
				disabled: busy,
				style: buttonStyle,
				onClick: disable
			}, t("managed.disable")) : h$2("button", {
				type: "button",
				disabled: busy,
				style: primaryStyle,
				onClick: () => enable(detail.id)
			}, t("managed.enable")))));
			return h$2("section", {
				"data-dsh-oidc-managed-provider": "true",
				style: { margin: "18px 0" }
			}, h$2("div", { style: {
				display: "flex",
				justifyContent: "space-between",
				gap: 16,
				marginBottom: 11
			} }, h$2("div", null, h$2("strong", { style: { fontSize: 14 } }, t("managed.title")), h$2("p", { style: {
				margin: "4px 0 0",
				color: textSecondary,
				fontSize: 12,
				lineHeight: 1.55
			} }, t("managed.description"))), canManageProfiles && h$2("button", {
				type: "button",
				disabled: busy,
				style: primaryStyle,
				onClick: () => {
					setError("");
					setNotice("");
					setAddOpen(true);
				}
			}, t("managed.add"))), configuration.configFile ? h$2("div", {
				"data-eduwork-config-file": true,
				style: {
					margin: "10px 0",
					color: textSecondary,
					fontSize: 12,
					lineHeight: 1.7,
					overflowWrap: "anywhere"
				}
			}, h$2("p", { style: { margin: 0 } }, t("managed.fileHint")), configuration.configFile.canOpen ? h$2("div", { style: {
				display: "flex",
				flexWrap: "wrap",
				gap: 8,
				marginTop: 10
			} }, h$2("button", {
				type: "button",
				style: primaryStyle,
				disabled: busy,
				onClick: () => run(() => service.openConfiguration("config"), t("managed.configOpened"))
			}, t("managed.openConfig")), h$2("button", {
				type: "button",
				style: buttonStyle,
				disabled: busy,
				onClick: () => run(() => service.openConfiguration("examples"), t("managed.examplesOpened"))
			}, t("managed.openExamples"))) : h$2("div", { style: { marginTop: 6 } }, h$2("div", null, t("managed.fileFallback"), h$2("code", null, configuration.configFile.path)), h$2("div", null, t("managed.examplesHint")))) : management.mode === "profile" && h$2("p", { style: {
				margin: "8px 0",
				color: textTertiary,
				fontSize: 11
			} }, t("managed.profileNotice")), login.pending && h$2("p", { role: "status" }, t("managed.waiting"), " ", h$2("button", {
				type: "button",
				style: buttonStyle,
				onClick: login.cancel
			}, t("managed.cancelLogin"))), error && h$2("p", {
				role: "alert",
				style: {
					color: "var(--dsw-alias-state-error-primary, #a82332)",
					fontSize: 12
				}
			}, error), notice && h$2("p", {
				role: "status",
				style: {
					color: "var(--dsw-alias-state-success-primary, #357a55)",
					fontSize: 12
				}
			}, notice), resourceIssues.includes("model_capabilities_conservative") && h$2("p", {
				role: "status",
				"data-dsw-oidc-resource-issue": "model_capabilities_conservative",
				style: {
					color: "var(--dsw-alias-state-warning-primary, #8a5a00)",
					fontSize: 12
				}
			}, t("managed.capabilityFallback")), restartRequired && canRestart && h$2("div", { style: {
				display: "flex",
				justifyContent: "space-between",
				gap: 12,
				margin: "10px 0",
				padding: 11,
				border: `1px solid ${border$1}`,
				borderRadius: 10
			} }, h$2("span", { style: {
				color: textSecondary,
				fontSize: 12
			} }, t("managed.restartNotice")), h$2("button", {
				type: "button",
				disabled: busy,
				style: primaryStyle,
				onClick: () => run(service.restart)
			}, t("managed.restart"))), providerCards, addDialog, detailDialog);
		}
		//#endregion
		//#region src/client/use-account-status.ts
		function useAccountStatus(service, profileID) {
			const subscribe = (0, react.useCallback)((changed) => service.subscribeAccounts((id) => {
				if (id === profileID) changed();
			}), [service, profileID]);
			const snapshot = (0, react.useCallback)(() => service.accountSnapshot(profileID), [service, profileID]);
			const status = (0, react.useSyncExternalStore)(subscribe, snapshot, snapshot);
			(0, react.useEffect)(() => {
				service.status(profileID).catch(() => {});
			}, [service, profileID]);
			return status;
		}
		//#endregion
		//#region src/client/account-state.js
		/** One account snapshot shared by onboarding, settings and sidebar consumers. */
		function createAccountState(base, { connected = async (_profileID) => {} } = {}) {
			const values = /* @__PURE__ */ new Map(), versions = /* @__PURE__ */ new Map(), epochs = /* @__PURE__ */ new Map(), reads = /* @__PURE__ */ new Map(), listeners = /* @__PURE__ */ new Set(), logins = /* @__PURE__ */ new Map();
			let disposed = false;
			const revision = (id) => versions.get(id) ?? 0;
			const invalidate = (id) => {
				versions.set(id, revision(id) + 1);
			};
			const epoch = (id) => epochs.get(id) ?? 0;
			const mutate = (id) => {
				invalidate(id);
				epochs.set(id, epoch(id) + 1);
				return epoch(id);
			};
			const publish = (status) => {
				if (disposed || !status?.profileID) return status;
				invalidate(status.profileID);
				const previous = values.get(status.profileID);
				if (JSON.stringify(previous) === JSON.stringify(status)) return previous;
				values.set(status.profileID, status);
				for (const listener of [...listeners]) listener(status.profileID);
				return status;
			};
			const status = (id) => {
				const version = revision(id), pending = reads.get(id);
				if (pending?.version === version) return pending.promise;
				const promise = base.status(id).then((value) => {
					if (revision(id) === version) publish(value);
					return values.get(id) ?? value;
				}).finally(() => {
					if (reads.get(id)?.promise === promise) reads.delete(id);
				});
				reads.set(id, {
					version,
					promise
				});
				return promise;
			};
			const activate = async (value) => {
				if (value?.state === "connected" && value.credentialReady) await connected(value.profileID);
			};
			const reconcile = async (id, select) => {
				const generation = mutate(id), result = await base.reconcile(id, {});
				if (epoch(id) === generation && !disposed) {
					publish(result);
					if (select) await activate(result);
				}
				return result;
			};
			return {
				service: {
					...base,
					status,
					accountSnapshot: (id) => values.get(id) ?? null,
					subscribeAccounts(listener) {
						listeners.add(listener);
						return () => listeners.delete(listener);
					},
					async begin(id) {
						const generation = mutate(id), result = await base.begin(id);
						if (epoch(id) !== generation || disposed) return result;
						if (result.mode === "external") logins.set(result.loginID, {
							id,
							generation
						});
						if (result.mode === "completed") {
							publish(result.status);
							await activate(result.status);
						}
						return result;
					},
					async loginStatus(loginID) {
						const next = await base.loginStatus(loginID), flow = logins.get(loginID);
						if (!flow || disposed || epoch(flow.id) !== flow.generation) return next;
						if (next.state === "completed" && next.status) {
							if (!flow.completion) {
								publish(next.status);
								flow.completion = activate(next.status);
							}
							await flow.completion;
						}
						return next;
					},
					reconcile: (id) => reconcile(id, false),
					useModels: (id) => reconcile(id, true),
					async logout(id) {
						const generation = mutate(id), result = await base.logout(id);
						if (epoch(id) === generation) publish(result);
						return result;
					},
					async refreshAccounts(ids) {
						for (const id of ids) invalidate(id);
						await Promise.all(ids.map((id) => status(id).catch(() => {})));
					}
				},
				dispose() {
					disposed = true;
					listeners.clear();
					logins.clear();
					reads.clear();
				}
			};
		}
		/** DSH 0.1.5 uses the current Session's ModelDirectory, not a global UI field. */
		async function selectConnectedModel(ctx, service, profileID, onlyIfMissing = false) {
			const { selection, changed } = await service.selectEnterpriseModel(profileID, { onlyIfMissing });
			if (!changed || !selection) return;
			const sessions = ctx.get?.("sessions");
			const current = sessions?.list?.getSnapshot().current;
			if (!current || sessions.subagentAddress(current) !== void 0) return;
			const directories = ctx.get?.("modelDirectories");
			if (!directories) throw new Error("已连接企业模型，但当前对话的模型选择器尚未准备好。请在模型菜单中选择。");
			const directory = directories.directoryFor(current);
			if (onlyIfMissing) {
				const state = await directory.load();
				if (state.current && state.routable !== false) return;
			}
			await directory.select(selection);
		}
		//#endregion
		//#region src/client/account-menu.ts
		const h$1 = react.default.createElement;
		const action = {
			width: "100%",
			textAlign: "left",
			border: 0,
			borderRadius: 7,
			padding: "9px 10px",
			font: "inherit",
			cursor: "pointer",
			background: "var(--dsw-alias-bg-layer-2, #f5f6f8)",
			color: "inherit"
		};
		const secondary = "var(--dsw-alias-label-secondary, #69717f)";
		function AccountMenu({ t, service, profile, children, renderSlot, wide = true }) {
			const status = useAccountStatus(service, profile.id);
			const [open, setOpen] = (0, react.useState)(false);
			const [position, setPosition] = (0, react.useState)({
				left: 12,
				bottom: 60
			});
			const [busy, setBusy] = (0, react.useState)(false);
			const [error, setError] = (0, react.useState)("");
			const trigger = (0, react.useRef)(null), panel = (0, react.useRef)(null);
			const initialFocus = (0, react.useRef)("first");
			const id = (0, react.useId)(), login = useSignIn(service);
			const signedIn = status?.state === "connected" || status?.state === "authenticated";
			const educationCategory = accountEduCategory(status);
			const educationLabel = educationCategory ? t(`account.eduCategory.${educationCategory}`) : "";
			const close = (restore = false) => {
				setOpen(false);
				if (restore) trigger.current?.focus();
			};
			(0, react.useEffect)(() => {
				if (!open) return;
				const place = () => {
					const rect = trigger.current?.getBoundingClientRect();
					if (rect) setPosition({
						left: Math.max(8, Math.min(rect.left, window.innerWidth - 304)),
						bottom: Math.max(8, window.innerHeight - rect.top + 8)
					});
				};
				const inside = (target) => target instanceof Node && (trigger.current?.contains(target) || panel.current?.contains(target));
				const outside = (event) => {
					if (!inside(event.target)) close();
				};
				place();
				const items = panel.current?.querySelectorAll("[role=\"menuitem\"]:not(:disabled)");
				const first = initialFocus.current === "last" ? items?.[items.length - 1] : items?.[0];
				initialFocus.current = "first";
				if (first) first.focus();
				else panel.current?.focus();
				document.addEventListener("pointerdown", outside, true);
				document.addEventListener("focusin", outside, true);
				window.addEventListener("resize", place);
				window.addEventListener("scroll", place, true);
				return () => {
					document.removeEventListener("pointerdown", outside, true);
					document.removeEventListener("focusin", outside, true);
					window.removeEventListener("resize", place);
					window.removeEventListener("scroll", place, true);
				};
			}, [open]);
			const run = async (operation, exit = false) => {
				setBusy(true);
				setError("");
				try {
					await operation();
					if (exit) close(true);
				} catch (cause) {
					setError(cause?.message || String(cause));
				} finally {
					setBusy(false);
				}
			};
			const keydown = (event) => {
				if (event.key === "Escape") {
					event.preventDefault();
					event.stopPropagation();
					close(true);
					return;
				}
				if (![
					"ArrowDown",
					"ArrowUp",
					"Home",
					"End"
				].includes(event.key)) return;
				event.preventDefault();
				const items = Array.from(panel.current?.querySelectorAll("[role=\"menuitem\"]:not(:disabled)") ?? []);
				const index = items.indexOf(document.activeElement);
				items[event.key === "Home" ? 0 : event.key === "End" ? items.length - 1 : (index + (event.key === "ArrowDown" ? 1 : -1) + items.length) % items.length]?.focus();
			};
			const button = (label, onClick) => h$1("button", {
				type: "button",
				role: "menuitem",
				disabled: busy,
				style: action,
				onClick
			}, label);
			const refreshAccount = () => service.reconcile(profile.id, {});
			const defaultContent = signedIn && button(busy ? t("menu.processing") : t("menu.check"), () => void run(refreshAccount));
			const content = open && h$1("div", {
				ref: panel,
				id,
				role: "menu",
				tabIndex: -1,
				"aria-label": t("menu.menu"),
				onKeyDown: keydown,
				style: {
					position: "fixed",
					zIndex: 11e3,
					...position,
					width: "min(296px, calc(100vw - 16px))",
					maxHeight: "min(540px, calc(100vh - 80px))",
					overflowY: "auto",
					boxSizing: "border-box",
					padding: 14,
					border: "1px solid var(--dsw-alias-border-l2, #e1e4eb)",
					borderRadius: 13,
					background: "var(--dsw-alias-bg-layer-1, #fff)",
					color: "var(--dsw-alias-label-primary, #20232c)",
					boxShadow: "0 12px 38px #17264d20",
					fontSize: 12
				}
			}, h$1("div", {
				role: "presentation",
				style: { padding: "2px 3px 12px" }
			}, h$1("strong", null, accountUserName(status) || accountOrganization(profile)), h$1("div", { style: {
				marginTop: 4,
				color: secondary
			} }, [accountAffiliation(status) || accountOrganization(profile), educationLabel].filter(Boolean).join(" · "))), typeof renderSlot === "function" ? renderSlot("oidc.account.menu.details", {
				profile,
				status,
				busy,
				run,
				refreshAccount,
				defaultContent
			}, { fallback: defaultContent }) : defaultContent, h$1("div", { style: {
				display: "grid",
				gap: 6
			} }, !signedIn && button(busy ? t("menu.processing") : profile.brand?.loginButtonLabel || t("menu.login"), () => void run(() => login.begin(profile.id))), signedIn && button(t("menu.logout"), () => void run(() => service.logout(profile.id), true))), login.pending && h$1("p", { role: "status" }, t("menu.waiting"), " ", h$1("button", {
				type: "button",
				role: "menuitem",
				style: action,
				onClick: login.cancel
			}, t("menu.cancel"))), error && h$1("p", {
				role: "alert",
				style: {
					color: "var(--dsw-alias-state-error-primary, #a14d3b)",
					marginBottom: 0
				}
			}, error));
			return h$1(react.default.Fragment, null, h$1("button", {
				ref: trigger,
				type: "button",
				"aria-label": `${accountUserName(status) || accountOrganization(profile)} · ${t("menu.menu")}`,
				"aria-haspopup": "menu",
				"aria-expanded": open,
				"aria-controls": open ? id : void 0,
				title: t("menu.menu"),
				onClick: () => setOpen((value) => !value),
				onKeyDown: (event) => {
					if (event.key === "ArrowDown" || event.key === "ArrowUp") {
						event.preventDefault();
						initialFocus.current = event.key === "ArrowUp" ? "last" : "first";
						setOpen(true);
					} else if (event.key === "Escape") close(true);
				},
				style: {
					display: "block",
					width: wide ? "100%" : 36,
					border: 0,
					borderRadius: 9,
					padding: wide ? "7px 4px" : 4,
					cursor: "pointer",
					background: "transparent",
					color: "inherit",
					textAlign: "left"
				}
			}, children), content && typeof document !== "undefined" ? (0, react_dom.createPortal)(content, document.body) : null);
		}
		//#endregion
		//#region src/client/index.ts
		const inject = [
			"slots",
			"locale",
			"remote",
			"theme"
		];
		const h = react.default.createElement;
		const enterpriseBrandPriority = -100;
		const border = "var(--dsw-alias-border-l2, #e5d4cc)";
		const button = Object.freeze({
			border: `1px solid ${border}`,
			borderRadius: 9,
			padding: "8px 12px",
			cursor: "pointer",
			background: "var(--dsw-alias-bg-layer-1, #fff)",
			color: "var(--dsw-alias-label-primary, #241a18)"
		});
		async function unwrapResult(operation, t) {
			const result = await operation;
			if (result?.ok === true) return result.value;
			throw new Error(result?.error?.message || result?.error?.code || t("account.unavailable"));
		}
		function ProductMark({ profile, size = 24 }) {
			const brand = profile.brand ?? {};
			if (brand.logoURL) return h("img", {
				src: brand.logoURL,
				width: size,
				height: size,
				alt: "",
				referrerPolicy: "no-referrer",
				style: {
					display: "block",
					objectFit: "contain",
					borderRadius: 5
				}
			});
			return h("span", {
				"aria-hidden": "true",
				style: {
					display: "grid",
					placeItems: "center",
					width: size,
					height: size,
					borderRadius: Math.max(5, Math.round(size * .18)),
					background: brand.primaryColor || "var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4d6bfe)",
					color: "white",
					fontSize: Math.max(11, Math.round(size * .52)),
					fontWeight: 750
				}
			}, brand.mark || accountOrganization(profile).slice(0, 1));
		}
		function ProductName({ profile }) {
			return h("span", { style: {
				fontWeight: 650,
				fontSize: 15,
				whiteSpace: "nowrap"
			} }, profile.brand?.productName || profile.displayName);
		}
		function installBrand(ctx, profile) {
			const brand = profile.brand ?? {};
			if (Object.keys(brand).length === 0) return () => {};
			const productName = brand.productName || profile.displayName;
			const previousTitle = document.title;
			document.title = productName;
			let clearTokens = () => {};
			if (brand.primaryColor) {
				const pair = (light, dark) => ({
					light,
					dark
				});
				clearTokens = ctx.theme.overrideTokens("dsh-oidc", {
					"--dsw-alias-brand-primary": pair(brand.primaryColor, brand.primaryColor),
					"--dsw-alias-brand-primary-new-colorprimary-new-color": pair(brand.primaryColor, brand.primaryColor),
					"--dsw-alias-button-primary-fill": pair(brand.primaryColor, brand.primaryColor),
					"--dsw-alias-state-business-primary": pair(brand.primaryColor, brand.primaryColor),
					"--dsw-alias-label-primary-bluish": pair(brand.primaryColor, brand.primaryColor)
				});
			}
			const effects = [
				ctx.slots.inject("sidebar.brand.mark", () => ctx.slots.register({
					name: "sidebar.brand.mark",
					priority: enterpriseBrandPriority,
					inject: () => ({ profile })
				}, ProductMark)),
				ctx.slots.inject("sidebar.brand.name", () => ctx.slots.register({
					name: "sidebar.brand.name",
					priority: enterpriseBrandPriority,
					inject: () => ({ profile })
				}, ProductName)),
				ctx.slots.inject("conversation.hero.brand.mark", () => ctx.slots.register({
					name: "conversation.hero.brand.mark",
					priority: enterpriseBrandPriority,
					inject: () => ({ profile })
				}, ProductMark))
			];
			return () => {
				for (const dispose of effects.reverse()) dispose?.();
				clearTokens();
				if (document.title === productName) document.title = previousTitle;
			};
		}
		function useAccount(service, profileID) {
			const status = useAccountStatus(service, profileID);
			const [busy, setBusy] = (0, react.useState)("");
			const [error, setError] = (0, react.useState)("");
			(0, react.useEffect)(() => {
				let active = true;
				service.status(profileID).catch((cause) => {
					if (active) setError(cause?.message || String(cause));
				});
				return () => {
					active = false;
				};
			}, [service, profileID]);
			const run = async (name, operation) => {
				setBusy(name);
				setError("");
				try {
					await operation();
				} catch (cause) {
					setError(cause?.message || String(cause));
				} finally {
					setBusy("");
				}
			};
			return {
				status,
				busy,
				error,
				run
			};
		}
		function EnterpriseAccountCard({ t, service, configuration }) {
			const [profileID, setProfileID] = (0, react.useState)(configuration.profiles[0]?.id || "");
			const profile = configuration.profiles.find((candidate) => candidate.id === profileID) || configuration.profiles[0];
			const account = useAccount(service, profile.id);
			const primary = {
				...button,
				background: profile.brand?.primaryColor || "var(--dsw-alias-state-business-primary, #5157af)",
				color: "white",
				borderColor: "transparent"
			};
			const login = useSignIn(service);
			const begin = () => account.run("login", () => login.begin(profile.id));
			const stateLabel = account.status?.state === "connected" ? t("account.connected") : t("account.disconnected");
			const userName = accountUserName(account.status);
			const educationCategory = accountEduCategory(account.status);
			const educationLabel = educationCategory ? t(`account.eduCategory.${educationCategory}`) : "";
			return h("section", { style: {
				padding: "16px 0",
				borderBottom: `1px solid ${border}`
			} }, h("div", { style: {
				display: "flex",
				justifyContent: "space-between",
				gap: 16,
				alignItems: "flex-start"
			} }, h("div", { style: {
				display: "flex",
				gap: 10,
				minWidth: 0
			} }, h(ProductMark, {
				profile,
				size: 36
			}), h("div", null, h("strong", { style: {
				display: "block",
				fontSize: 14
			} }, userName || profile.displayName), h("span", { style: {
				color: "var(--dsw-alias-label-secondary)",
				fontSize: 12
			} }, accountStatusLine(profile, stateLabel, userName, accountAffiliation(account.status), educationLabel)))), configuration.profiles.length > 1 && h("select", {
				value: profile.id,
				onChange: (event) => setProfileID(event.currentTarget.value),
				style: button
			}, ...configuration.profiles.map((candidate) => h("option", {
				key: candidate.id,
				value: candidate.id
			}, candidate.displayName)))), h("p", { style: {
				margin: "12px 0 0",
				color: "var(--dsw-alias-label-secondary)",
				fontSize: 12,
				lineHeight: 1.6
			} }, profile.brand?.loginDescription || (profile.provider ? t("account.description") : t("account.identityDescription"))), h("div", { style: {
				marginTop: 12,
				display: "flex",
				gap: 8,
				flexWrap: "wrap"
			} }, account.status?.state !== "connected" && h("button", {
				type: "button",
				disabled: Boolean(account.busy),
				style: primary,
				onClick: begin
			}, account.busy ? t("account.connecting") : profile.brand?.loginButtonLabel || t("account.login")), account.status?.state === "connected" && h("button", {
				type: "button",
				disabled: Boolean(account.busy),
				style: button,
				onClick: () => account.run("reconcile", () => service.reconcile(profile.id, {}))
			}, account.busy ? t("account.checking") : t("account.check")), account.status?.state !== "signed_out" && h("button", {
				type: "button",
				disabled: Boolean(account.busy),
				style: button,
				onClick: () => account.run("logout", () => service.logout(profile.id))
			}, t("account.logout")), profile.brand?.supportURL && h("a", {
				href: profile.brand.supportURL,
				target: "_blank",
				rel: "noopener noreferrer",
				style: {
					...button,
					textDecoration: "none"
				}
			}, t("account.help"))), login.pending && h("p", { role: "status" }, t("account.waiting"), " ", h("button", {
				type: "button",
				style: button,
				onClick: login.cancel
			}, t("account.cancelLogin"))), account.error && h("p", {
				role: "alert",
				style: {
					margin: "10px 0 0",
					color: "var(--dsw-alias-state-error-primary, #a82332)",
					fontSize: 12
				}
			}, account.error), h("p", { style: {
				margin: "10px 0 0",
				color: "var(--dsw-alias-label-tertiary)",
				fontSize: 11
			} }, profile.provider ? `${profile.provider.displayName} · ${profile.provider.models.map((model) => model.name).join("、")}` : t("account.other")));
		}
		function EnterpriseOnboarding({ t, service, configuration, complete }) {
			const profile = configuration.profiles[0];
			const account = useAccount(service, profile.id);
			(0, react.useEffect)(() => {
				if (account.status?.state === "connected" && !account.busy && !account.error) complete();
			}, [
				account.status?.state,
				account.busy,
				account.error,
				complete
			]);
			const login = useSignIn(service);
			if (account.status === null || account.status?.state === "connected" && !account.busy && !account.error) return null;
			const primary = {
				...button,
				background: profile.brand?.primaryColor || "var(--dsw-alias-state-business-primary, #5157af)",
				color: "white",
				borderColor: "transparent"
			};
			const begin = () => account.run("login", () => login.begin(profile.id));
			return h("div", { style: {
				position: "fixed",
				inset: 0,
				zIndex: 1e4,
				display: "grid",
				placeItems: "center",
				padding: 24,
				background: "rgba(28, 24, 23, .32)",
				backdropFilter: "blur(4px)",
				boxSizing: "border-box"
			} }, h("section", {
				role: "dialog",
				"aria-modal": "true",
				"aria-label": profile.brand?.loginTitle || t("account.dialog"),
				style: {
					boxSizing: "border-box",
					width: "min(540px, 100%)",
					maxHeight: "calc(100vh - 48px)",
					overflow: "auto",
					border: `1px solid ${border}`,
					borderRadius: 16,
					padding: 26,
					background: "var(--dsw-alias-bg-layer-1, #fff)",
					color: "var(--dsw-alias-label-primary, #241a18)",
					boxShadow: "0 24px 80px rgba(42, 28, 24, .22)"
				}
			}, h("div", { style: {
				display: "flex",
				alignItems: "center",
				gap: 12
			} }, h(ProductMark, {
				profile,
				size: 40
			}), h("div", null, h("h2", { style: {
				margin: 0,
				fontSize: 20,
				fontWeight: 650
			} }, profile.brand?.loginTitle || t("account.dialog")), h("div", { style: {
				marginTop: 3,
				color: "var(--dsw-alias-label-secondary)",
				fontSize: 12
			} }, accountOrganization(profile)))), h("p", { style: {
				margin: "18px 0 0",
				color: "var(--dsw-alias-label-secondary)",
				fontSize: 13,
				lineHeight: 1.7
			} }, profile.brand?.loginDescription || (profile.provider ? t("account.shortDescription") : t("account.identityDescription"))), h("div", { style: {
				marginTop: 20,
				display: "flex",
				gap: 9,
				flexWrap: "wrap"
			} }, h("button", {
				type: "button",
				disabled: Boolean(account.busy),
				style: primary,
				onClick: account.status?.state === "connected" ? () => account.run("select", () => service.useModels(profile.id)) : begin
			}, account.busy ? t("account.connecting") : account.status?.state === "connected" ? t("account.useModels") : profile.brand?.loginButtonLabel || t("account.login")), h("button", {
				type: "button",
				disabled: Boolean(account.busy),
				style: button,
				onClick: complete
			}, t("account.other"))), login.pending && h("p", { role: "status" }, t("account.waiting"), " ", h("button", {
				type: "button",
				style: button,
				onClick: login.cancel
			}, t("account.cancelLogin"))), account.error && h("p", {
				role: "alert",
				style: {
					margin: "12px 0 0",
					color: "var(--dsw-alias-state-error-primary, #a82332)",
					fontSize: 12
				}
			}, account.error), h("p", { style: {
				margin: "16px 0 0",
				color: "var(--dsw-alias-label-tertiary)",
				fontSize: 11,
				lineHeight: 1.55
			} }, profile.provider ? `${t("account.enabled")} ${profile.provider.displayName}: ${profile.provider.models.map((model) => model.name).join("、")}` : t("account.other"))));
		}
		function FooterAccount({ t, service, configuration, renderSlot, wide = true }) {
			const profile = configuration.profiles[0];
			const status = useAccountStatus(service, profile.id);
			const userName = accountUserName(status);
			const educationCategory = accountEduCategory(status);
			const educationLabel = educationCategory ? t(`account.eduCategory.${educationCategory}`) : "";
			const statusLabel = status?.state === "connected" ? "" : t("account.footerSetup");
			const account = h(AccountMenu, {
				t,
				service,
				profile,
				renderSlot,
				wide
			}, h("div", { style: {
				display: "flex",
				alignItems: "center",
				gap: 9,
				minWidth: 0
			} }, h(ProductMark, {
				profile,
				size: 28
			}), wide && h("div", { style: { minWidth: 0 } }, h("div", { style: {
				overflow: "hidden",
				textOverflow: "ellipsis",
				whiteSpace: "nowrap",
				fontSize: 13,
				fontWeight: 600
			} }, userName || accountOrganization(profile)), h("div", { style: {
				fontSize: 10,
				color: "var(--dsw-alias-label-tertiary)"
			} }, accountStatusLine(profile, statusLabel, userName, accountAffiliation(status), educationLabel)))));
			return h("div", { style: {
				display: "flex",
				flexDirection: "column",
				width: wide ? "100%" : 36,
				minWidth: 0
			} }, account, typeof renderSlot === "function" ? renderSlot("oidc.account.footer.details", {
				profile,
				status,
				service,
				wide
			}, { fallback: null }) : null);
		}
		async function apply(ctx) {
			ctx.effect(() => ctx.locale.register(NS, dictionaries), "oidc: dictionaries");
			const t = ctx.locale.bind(NS);
			const unwrap = (operation) => unwrapResult(operation, t);
			const disposeRemote = await ctx.remote.$mount(TYPERT_REMOTE);
			ctx.inject(["remote.oidcAccounts"], (surfaceCtx) => {
				let cancelled = false;
				let disposeBrand = () => {};
				const disposers = [];
				const base = {
					configuration: () => unwrap(surfaceCtx.remote.oidcAccounts.configuration()),
					openConfiguration: (target) => unwrap(surfaceCtx.remote.oidcAccounts.openConfiguration(target)),
					status: (profileID) => unwrap(surfaceCtx.remote.oidcAccounts.status(profileID)),
					resources: (profileID) => unwrap(surfaceCtx.remote.oidcAccounts.resources(profileID)),
					begin: (profileID) => unwrap(surfaceCtx.remote.oidcAccounts.begin(profileID)),
					loginStatus: (loginID) => unwrap(surfaceCtx.remote.oidcAccounts.loginStatus(loginID)),
					cancelLogin: (loginID) => unwrap(surfaceCtx.remote.oidcAccounts.cancelLogin(loginID)),
					reconcile: (profileID, options) => unwrap(surfaceCtx.remote.oidcAccounts.reconcile(profileID, options)),
					selectEnterpriseModel: (profileID, options) => unwrap(surfaceCtx.remote.oidcAccounts.selectEnterpriseModel(profileID, options)),
					logout: (profileID) => unwrap(surfaceCtx.remote.oidcAccounts.logout(profileID)),
					management: () => unwrap(surfaceCtx.remote.oidcAccounts.management()),
					activate: (profileID) => unwrap(surfaceCtx.remote.oidcAccounts.activate(profileID)),
					configure: (profileID) => unwrap(surfaceCtx.remote.oidcAccounts.configure(profileID)),
					addCustom: (baseURL) => unwrap(surfaceCtx.remote.oidcAccounts.addCustom(baseURL)),
					updateCustom: (profileID, baseURL) => unwrap(surfaceCtx.remote.oidcAccounts.updateCustom(profileID, baseURL)),
					removeProfile: (profileID) => unwrap(surfaceCtx.remote.oidcAccounts.removeProfile(profileID)),
					configureModels: (profileID, modelMode, models) => unwrap(surfaceCtx.remote.oidcAccounts.configureModels(profileID, modelMode, models)),
					restart: () => unwrap(surfaceCtx.remote.oidcAccounts.restart())
				};
				const accounts = createAccountState(base, { connected: (profileID) => selectConnectedModel(surfaceCtx, base, profileID) });
				const service = accounts.service;
				service.configuration().then((configuration) => {
					if (cancelled || configuration.uiMode === "external") return;
					const ids = configuration.profiles.map((profile) => profile.id);
					const refreshAccounts = () => service.refreshAccounts(ids);
					if (typeof surfaceCtx.remote.$on === "function") disposers.push(surfaceCtx.remote.$on("credentials/reference-updated", refreshAccounts));
					if (typeof surfaceCtx.on === "function") disposers.push(surfaceCtx.on("connection/reset", refreshAccounts));
					refreshAccounts().then(async () => {
						if (cancelled) return;
						const connected = configuration.profiles.find((profile) => profile.provider && service.accountSnapshot(profile.id)?.credentialReady);
						if (connected) await selectConnectedModel(surfaceCtx, base, connected.id, true);
					}).catch(() => {});
					disposers.push(surfaceCtx.slots.inject("settings.models.footer", () => surfaceCtx.slots.register({
						name: "settings.models.footer",
						id: "dsh-oidc-enterprise",
						locale: NS,
						order: -100,
						inject: () => ({
							service,
							configuration
						})
					}, ManagedProviderCard)));
					if (configuration.uiMode === "models-only" || configuration.profiles.length === 0) return;
					if (configuration.manageProductBrand !== false) disposeBrand = installBrand(surfaceCtx, configuration.profiles[0]);
					disposers.push(surfaceCtx.slots.inject("settings.onboarding", () => surfaceCtx.slots.register({
						name: "settings.onboarding",
						id: "dsh-oidc-enterprise",
						locale: NS,
						order: -10,
						inject: () => ({
							service,
							configuration
						})
					}, EnterpriseOnboarding)));
					disposers.push(surfaceCtx.slots.inject("sidebar.footer.action", () => surfaceCtx.slots.register({
						name: "sidebar.footer.action",
						id: "dsh-oidc-account",
						locale: NS,
						order: -90,
						children: {
							"oidc.account.menu.details": {
								kind: "single",
								scope: "root"
							},
							"oidc.account.footer.details": {
								kind: "single",
								scope: "root"
							}
						},
						inject: () => ({
							service,
							configuration
						})
					}, FooterAccount)));
					disposers.push(surfaceCtx.slots.inject("settings.general.item", () => surfaceCtx.slots.register({
						name: "settings.general.item",
						id: "dsh-oidc-account",
						locale: NS,
						order: 10,
						inject: () => ({
							service,
							configuration
						})
					}, EnterpriseAccountCard)));
				}).catch((cause) => {
					console.error("dsh-oidc client initialization failed", cause);
				});
				surfaceCtx.effect(() => () => {
					cancelled = true;
					accounts.dispose();
					for (const dispose of disposers.reverse()) dispose?.();
					disposeBrand();
				}, "dsh-oidc: client surfaces");
			});
			return async () => {
				await disposeRemote();
			};
		}
		//#endregion
		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});

//# sourceMappingURL=client.js.map