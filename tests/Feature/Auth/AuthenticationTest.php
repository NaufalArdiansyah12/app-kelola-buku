<?php

namespace Tests\Feature\Auth;

use Tests\LibraryTestCase;

class AuthenticationTest extends LibraryTestCase
{
    public function test_admin_login_and_logout(): void
    {
        $this->get('/login')->assertOk();
        $this->post('/login', ['username' => 'tester', 'password' => 'wrong'])->assertSessionHasErrors('username');
        $this->assertGuest();
        $this->post('/login', ['username' => 'tester', 'password' => 'test-password'])->assertRedirect('/dashboard');
        $this->assertAuthenticatedAs($this->admin);
        $this->post('/logout')->assertRedirect('/');
        $this->assertGuest();
        $this->get('/dashboard')->assertRedirect('/login');
    }
}
