<?php
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

class RoleController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $roles = auth()->user()?->hasRole('superadmin')
            ? Role::with('permissions')->get()
            : Role::where('name', '!=', 'superadmin')->with('permissions')->get();

        return Inertia::render('Roles/Index', [
            'roles' => $roles,
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('Roles/Create', [
            'permissions' => Permission::pluck('name'),
        ]);

    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'floating_name' => 'required',
            'permissions'   => 'required',
            'permissions.*' => 'string|exists:permissions,name',
        ]);
        if ($request->floating_name === 'superadmin' && ! $request->user()->hasRole('superadmin')) {
            abort(403, 'Not allowed to create superadmin role.');
        }
        $role = Role::create(['name' => $request->floating_name]);
        $role->syncPermissions($request->permissions);
        return to_route('roles.index');
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $role = Role::findOrFail($id);
        if ($role->name === 'superadmin' && ! auth()->user()?->hasRole('superadmin')) {
            abort(403);
        }
        return Inertia::render('Roles/Show', [
            'role'        => $role,
            'permissions' => $role->permissions->pluck('name'),
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        $role = Role::findOrFail($id);
        if ($role->name === 'superadmin' && ! auth()->user()?->hasRole('superadmin')) {
            abort(403);
        }
        return Inertia::render('Roles/Edit', [
            'role'            => $role,
            'rolePermissions' => $role->permissions->pluck('name'),
            'permissions'     => Permission::pluck('name'),
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $request->validate([
            'floating_name' => 'required',
            'permissions'   => 'required',
            'permissions.*' => 'string|exists:permissions,name',
        ]);
        $role = Role::findOrFail($id);
        if (($role->name === 'superadmin' || $request->floating_name === 'superadmin') && ! $request->user()->hasRole('superadmin')) {
            abort(403);
        }
        $role->name = $request->floating_name;
        $role->save();
        $role->syncPermissions($request->permissions);
        return to_route('roles.index');

    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $role = Role::findOrFail($id);
        if ($role->name === 'superadmin' && ! auth()->user()?->hasRole('superadmin')) {
            abort(403);
        }
        $role->delete();
        return to_route('roles.index');
    }
}
