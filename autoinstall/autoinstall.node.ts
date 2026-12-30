namespace $ {
	const path = require/****/( 'path' ) as typeof import/****/( 'path' )
	const mod = require/****/( 'module' ) as typeof import/****/( 'module' )
	const localRequire = mod.createRequire(path.join(process.cwd(), 'package.json'))

	export function $node_autoinstall(this: typeof $, name: string) {
		this.$node_autoinstall_npm({ name, lock: true, try_requre: true })
	}

	export function $node_autoinstall_npm(this: typeof $,
		{
			name,
			dir = '.',
			save,
			prefixed = false,
			lock = false,
			try_requre = false
		}: {
			try_requre?: boolean
			name: string
			dir?: string
			lock?: boolean
			save?: 'dev' | 'prod' | null
			prefixed?: boolean
		}
	) {
		if( try_requre ) {
			try {
				localRequire.resolve( name )
				return
			} catch {}
		}

		const prefix = ['npm', 'install', ... lock ? [] : '--no-package-lock',  ... prefixed ? [ '--prefix', dir ] : [] ]
		const command = [... prefix, ...save ? [save === 'dev' ? '--save-dev' : '--save'] : ['--omit-dev'], name ]

		const types_command = [...prefix, ...save ? ['--save-dev'] : ['--omit-dev'], '@types/' + name ]

		this.$mol_file.unwatched( () => this.$mol_run.spawn({ command, dir }), dir )

		try {
			this.$mol_file.unwatched( () => this.$mol_run.spawn({ command: types_command, dir }), dir )
		} catch (e) {
			if( this.$mol_promise_like( e ) ) this.$mol_fail_hidden( e )
			this.$mol_fail_log(e)
		}
	}
}
