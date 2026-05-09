<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class HomeController
{
    public function index (Request $request) {

    // dd($request->ip());
        return view("index");
    }
    
    /**
     * Create new or update if already exist
     */
    public function upsert (Request $request) {
        return "Upserttt";
    }
}
