# Buttons

The Buttons extension for DataTables provides a common set of options, API methods and styling to display buttons on a page that will interact with a [DataTable](https://datatables.net/). Modules are also provided for data export, printing and column visibility control.


## Installation

The primary way to obtain Buttons is to use the [DataTables download builder](//datatables.net/download/) and select the "Buttons" option, along with any other components (and styling) you want to use in your tables.

The download builder provides instructions for how to use the software via the [DataTables CDN](https://cdn.datatables.net), or via a package manager such as NPM ([`datatables.net-buttons`](https://www.npmjs.com/package/datatables.net-buttons)).

See the [documentation](https://datatables.net/manual/extensions/buttons/installation) for full details.


## Basic usage

Buttons is initialised using the `buttons` option in the DataTables constructor, giving an array of the buttons that should be shown. Further options can be specified using this option as an object - see the documentation for details. For example:

```js
$(document).ready( function () {
    $('#example').DataTable( {
    	buttons: [ 'csv', 'excel', 'pdf', 'print' ]
    } );
} );
```


## Documentation / support

* [Documentation](https://datatables.net/extensions/buttons/)
* [DataTables support forums](http://datatables.net/forums)


## GitHub

If you fancy getting involved with the development of Buttons and help make it better, please refer to its [GitHub repo](https://github.com/DataTables/Buttons)

