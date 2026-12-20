namespace $ {

	export function $node_version(this: typeof $, name: string, dir = '.') {

		try {
			// @todo как реактивно обновлять версию, если она в npm поменялась?
			const result = this.$mol_run.spawn( { command: ['npm', 'view' , name , 'versions', '--json'], dir } )
			const versions = ( [] as string[] ).concat( JSON.parse( result.stdout.toString() ) )

			return this.$mol_semver.from_string(versions.at(-1) ?? '')
		} catch( error ) {
			if ($mol_fail_catch(error)) {
				if (! (error as Error).message.match(/code E404/)) {
					console.error( error )
				}
			}
		}

		return null
	}

}
